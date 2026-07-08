import { ContentEditor } from "@/components/admin/ContentEditor";

export default async function AdminContentSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  return <ContentEditor section={section} />;
}
