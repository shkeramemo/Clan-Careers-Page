import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#070706]/88 shadow-lg shadow-black/20 backdrop-blur-xl">
      <Container className="flex min-h-16 items-center sm:min-h-20">
        <p className="max-w-[170px] text-sm font-semibold uppercase tracking-[0.2em] text-[#f4ead8] sm:max-w-none sm:text-base">
          {siteConfig.companyName}
        </p>
      </Container>
    </header>
  );
}
