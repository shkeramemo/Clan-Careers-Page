import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050504]">
      <Container className="flex flex-col gap-3 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          (c) {new Date().getFullYear()} {siteConfig.companyName}. All rights
          reserved.
        </p>
        <p className="text-stone-400">{siteConfig.url.replace("https://", "")}</p>
      </Container>
    </footer>
  );
}
