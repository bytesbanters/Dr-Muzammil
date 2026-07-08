import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb-client";
import { dbConnect, isDbConfigured } from "@/lib/db";
import { AdminEmail } from "@/models/AdminEmail";
import { User } from "@/models/User";
import { BOOTSTRAP_ADMIN_EMAIL } from "@/lib/constants";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: clientPromise ? MongoDBAdapter(clientPromise) : undefined,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days — short-lived so a demoted admin's token expires quickly
  },
  pages: {
    signIn: "/login",
  },
  trustHost: true,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const email = (user.email || "").toLowerCase();
        let role: "admin" | "patient" = email === BOOTSTRAP_ADMIN_EMAIL ? "admin" : "patient";

        if (isDbConfigured()) {
          try {
            await dbConnect();

            const adminCount = await AdminEmail.countDocuments();
            if (adminCount === 0) {
              await AdminEmail.create({ email: BOOTSTRAP_ADMIN_EMAIL, addedBy: "system" });
            }

            const isListedAdmin = await AdminEmail.findOne({ email });
            role = isListedAdmin ? "admin" : "patient";

            await User.updateOne({ email }, { $set: { role } });
          } catch {
            // DB hiccup — fall back to the fast-path role computed above
          }
        }

        token.role = role;
        token.id = (user.id as string) || (token.sub as string) || "";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as "admin" | "patient";
        session.user.id = token.id as string;
      }
      return session;
    },
  },
});
