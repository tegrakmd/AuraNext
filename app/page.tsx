import { Integlayout } from "@/components/PageLayout";
import { Pprofil } from "./components/profil";
import { Cover } from "./components/Cover";
import { GroupA } from "./components/groupA";
import { YoutubeLast } from "./components/Youtube";
import { Coffee } from "./components/coffee";
import { Insta } from "./components/Instagram";
import { Cta } from "./components/FormC";
import { GetFree } from "./components/getFree";
import IntegrationsSection from "@/components/integrations-5";
import { Stack } from "./components/stack";
import { GridPattern } from "@/components/GridPattern";

export default function Home() {
  return (
    <div className="w-full flex items-center md:p-[80px] relative ">
      <GridPattern />
      <Integlayout>
        <Pprofil />
        <Cover />
        <GroupA />
        <YoutubeLast />
        <Coffee />
        <Insta />
        <Stack />
        <Cta />
        <IntegrationsSection />
        <GetFree />
      </Integlayout>
      <div className="bg-gradient-to-t from-background/80 h-300 fixed bottom-0 inset-x-0 mx-auto z-[1] "></div>
    </div>
  );
}
