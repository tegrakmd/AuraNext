import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

import Image from "next/image";
import Link from "next/link";
// ========= Types =========== //
interface InstaItem {
  profil: string;
  images: string[];
  title: string;
  Description: string;
  link: string;
}

// ========= Data =========== //
const InstaData: InstaItem[] = [
  {
    profil: "/tegrakmd.webp",
    images: [
      "/webdesign.webp",
      "/godlike.webp",
      "/cover.webp",
      "/canva.webp",
      "/tegrakmd.webp",
    ],
    title: "From Instagram",
    Description: "Find my blog,stack, and more !",
    link: "https://www.instagram.com/_tegrakmd/",
  },
];
export function Insta() {
  return (
    <div className="mt-4 space-y-4 ">
      {InstaData.map((InstaA, index) => {
        return (
          <Card
            key={index}
            className=" bg-input/30 p-4 relative rounded-[12px] shadow-none">
            <CardContent className="p-0 space-y-4 overflow-hidden">
              <div className="flex items-center gap-x-3 w-full">
                <div className="relative w-fit ">
                  <Link href={InstaA.link} target="_blank">
                    <Avatar className="size-10 border">
                      <AvatarImage src={InstaA.profil} alt={InstaA.title} />
                      <AvatarFallback>HR</AvatarFallback>
                    </Avatar>
                  </Link>
                </div>
                <div className="space-y-0.5 text-md">
                  <h2 className="font-semibold">
                    <Link href={InstaA.link} target="_blank">
                      {InstaA.title}
                    </Link>
                  </h2>
                </div>
              </div>
              <div className="flex mx-auto w-full ">
                <div className="flex gap-x-2 overflow-x-auto scroll-smooth items-center no-scrollbar">
                  {InstaA.images.map((imageSrc, i) => {
                    return (
                      <div
                        key={i}
                        className="aspect-square w-[220px] rounded-md border bg-input relative overflow-hidden flex-shrink-0">
                        <Image
                          src={imageSrc}
                          alt={`${InstaA.title} - Image ${i + 1}`}
                          className="w-full h-full object-cover inset-0 absolute z-[1] hover:scale-105 cursor-pointer transition pointer-events-none"
                          width={1035}
                          height={1035}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
