import Link from "next/link";
import { CMS_SCHEMA_MAP } from "@/lib/cms-schema-map";
import { Card } from "@/components/ui/Card";
import { ArrowRight, FileText } from "@/components/icons";

export default function AdminContentPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Site Content</h1>
      <p className="mt-1 text-sm text-muted">
        Edit the text and images that appear across the public site.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(CMS_SCHEMA_MAP).map(([key, config]) => (
          <Link key={key} href={`/admin/content/${key}`}>
            <Card className="flex h-full items-start gap-3 transition-shadow hover:shadow-md">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                <FileText className="size-5" />
              </span>
              <div className="flex-1">
                <p className="font-semibold text-ink">{config.label}</p>
                <p className="mt-1 text-xs text-muted">{config.description}</p>
              </div>
              <ArrowRight className="mt-2 size-4 shrink-0 text-muted" />
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
