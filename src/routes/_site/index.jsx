import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Pillars from "@/components/home/Pillars";
import ReservePreview from "@/components/home/ReservePreview";
import Chains from "@/components/home/Chains";
import Roadmap from "@/components/home/Roadmap";
import ClosingCta from "@/components/home/ClosingCta";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "USDN — Fully reserved dollar stablecoin by NIS Tech" },
      {
        name: "description",
        content:
          "USDN is a fully reserved dollar stablecoin from NIS Tech: 1:1 cash and U.S. Treasury backing, native issuance on seven chains, monthly attestation and direct redemption. Pre-launch, targeting Q2 2027.",
      },
      { property: "og:title", content: "USDN — Fully reserved dollar stablecoin by NIS Tech" },
      {
        property: "og:description",
        content:
          "The dollar your order book can rely on. Fully reserved, native on seven chains, attested monthly.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Pillars />
      <ReservePreview />
      <Chains />
      <Roadmap />
      <ClosingCta />
    </>
  );
}