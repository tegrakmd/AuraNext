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

export default function Home() {
  return (
    <div className="w-full flex items-center md:p-[80px] relative ">
      {/* <div style={"width:100%;height:100%;background-color:transparent;background-image:linear-gradient(var(--token-62be83f1-0097-4872-b224-94c7b2aa11d6, rgb(245, 245, 245)) 2px, transparent 2px), linear-gradient(90deg, var(--token-62be83f1-0097-4872-b224-94c7b2aa11d6, rgb(245, 245, 245)) 2px, transparent 2px), linear-gradient(var(--token-62be83f1-0097-4872-b224-94c7b2aa11d6, rgb(245, 245, 245)) 1px, transparent 1px), linear-gradient(90deg, var(--token-62be83f1-0097-4872-b224-94c7b2aa11d6, rgb(245, 245, 245)) 1px, var(--token-b51ef5c2-aa9a-430c-a5f7-c49146f35812, rgb(253, 253, 252)) 1px);background-position:-2px -2px, -2px -2px, -1px -1px, -1px -1px;background-size:50px 50px, 50px 50px, 10px 10px, 10px 10px;border-radius:0"}></div> */}
      {/* .framer-EXD95 .framer-g8fgki {
    background: linear-gradient(0deg, var(--token-b51ef5c2-aa9a-430c-a5f7-c49146f35812, #fdfdfc)
#161616
 0%, #16161600 100%);
    z-index: 2;
    flex: none;
    position: absolute;
    inset: 0;
    overflow: hidden;
} */}
      <Integlayout>
        <Pprofil />
        <Cover />
        <GroupA />
        <YoutubeLast />
        <Coffee />
        <Insta />
        <Coffee />
        <Stack />
        <Cta />
        <IntegrationsSection />
        <GetFree />
      </Integlayout>
      {/* <div className="bg-gradient-to-t from-background/80 h-10 md:h-12  fixed bottom-0 inset-x-0 mx-auto z-40 "></div> */}
    </div>
  );
}
