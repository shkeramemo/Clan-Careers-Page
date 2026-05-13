import { PageHeader, Panel, RecommendationCard } from "@/components/admin/admin-ui";

export function NextStepsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Next Steps"
        title="Backend and access control plan"
        description="The admin UI is now separated into pages. These are the backend pieces I recommend adding next."
      />

      <Panel
        eyebrow="Recommended next steps"
        title="Production readiness"
        description="These pieces should come before giving the dashboard to the HR team."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <RecommendationCard
            title="Admin authentication"
            description="Use Supabase Auth with an HR/admin allowlist before exposing application data."
          />
          <RecommendationCard
            title="Persist roles"
            description="Move role drafts from local state to a Supabase jobs table with draft, published, and unpublished status."
          />
          <RecommendationCard
            title="Private CV storage"
            description="Upload CVs to a private Supabase Storage bucket and generate signed links for HR."
          />
        </div>
      </Panel>
    </div>
  );
}
