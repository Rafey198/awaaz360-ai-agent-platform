import { HeroMotion } from "@/components/home/HeroMotion";
import { ProblemSection } from "@/components/home/ProblemSection";
import { WorkflowPreview } from "@/components/home/WorkflowPreview";
import { UniquePitchSection } from "@/components/home/UniquePitchSection";

export default function HomePage() {
  return (
    <>
      <HeroMotion />
      <UniquePitchSection />
      <ProblemSection />
      <WorkflowPreview />
    </>
  );
}
