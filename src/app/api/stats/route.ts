import { NextResponse } from "next/server";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { Appointment } from "@/models/Appointment";
import { ContactQuery } from "@/models/ContactQuery";
import { BlogPost } from "@/models/BlogPost";
import { requireAdmin } from "@/lib/session";

export async function GET() {
  const guard = await requireAdmin();
  if (guard) return guard;

  if (!isDbConfigured()) {
    return NextResponse.json({
      pendingAppointments: 0,
      totalAppointmentsThisMonth: 0,
      newQueries: 0,
      publishedPosts: 0,
    });
  }

  await dbConnect();

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const [pendingAppointments, totalAppointmentsThisMonth, newQueries, publishedPosts] =
    await Promise.all([
      Appointment.countDocuments({ status: "pending" }),
      Appointment.countDocuments({ createdAt: { $gte: startOfMonth } }),
      ContactQuery.countDocuments({ status: "new" }),
      BlogPost.countDocuments({ isPublished: true }),
    ]);

  return NextResponse.json({
    pendingAppointments,
    totalAppointmentsThisMonth,
    newQueries,
    publishedPosts,
  });
}
