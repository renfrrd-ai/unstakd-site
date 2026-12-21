import { Hero, StackStrip } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Architecture, Cli, Closing, Faq, Features, Footer, HowItWorks, SelfHost, Tour } from "@/components/sections";

// Structured data so search engines know this page describes a piece of software.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Unstakd",
  url: "https://unstakd.com",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Linux",
  description: "An open-source, self-hosted deploy platform for a single server: push to GitHub and get an HTTPS URL, with rollbacks and one-click Postgres and Redis.",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main>
        <Hero />
        <StackStrip />
        <Features />
        <Tour />
        <HowItWorks />
        <Cli />
        <SelfHost />
        <Architecture />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
