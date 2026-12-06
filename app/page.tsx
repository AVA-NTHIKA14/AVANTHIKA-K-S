import dynamic from "next/dynamic";
import { CONTENT } from "../content/content";
import { fetchGitHubContributions } from "./lib/github";
import HeroScene from "./components/HeroScene";

const CustomCursor = dynamic(() => import("./components/CustomCursor"), { ssr: false });
const WorkGrid = dynamic(() => import("./components/WorkGrid"));
const DesignerWhoCodes = dynamic(() => import("./components/DesignerWhoCodes"));
const CodedTimeline = dynamic(() => import("./components/CodedTimeline"));
const ContactSection = dynamic(() => import("./components/ContactSection"));

export default async function Home() {
  const graphData = await fetchGitHubContributions(
    CONTENT.designerWhoCodes.githubUsername
  );

  return (
    <main className="relative bg-[var(--bg-canvas)] transition-colors duration-300">
      <CustomCursor />
      <HeroScene />
      <WorkGrid />
      <DesignerWhoCodes graphData={graphData} />
      <CodedTimeline />
      <ContactSection />
    </main>
  );
}
