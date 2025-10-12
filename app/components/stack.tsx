import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
//
import {
  LucideComputer,
  Umbrella,
  TreePine,
  Droplets,
  LucideIcon,
} from "lucide-react";

// ========= Data =========== //
// ========= Data =========== //
interface StackItem {
  Icon: LucideIcon;
  title: string;
  Description: string;
  link: string;
}
// ========= Data =========== //

const StackData: StackItem[] = [
  {
    Icon: LucideComputer,
    title: "Software I Use",
    Description: "",
    link: "www.instagram.com",
  },
  {
    Icon: Umbrella,
    title: "Pinterest",
    Description: "Find my blog.",
    link: "www.instagram.com",
  },
  {
    Icon: TreePine,
    title: "Figma",
    Description: "Find my blog.",
    link: "www.instagram.com",
  },
  {
    Icon: Droplets,
    title: "VsCode",
    Description: "Find my blog.",
    link: "www.instagram.com",
  },
];
export function Stack() {
  return (
    <div className="mt-4 bg-input/30 shadow-none rounded-[12px] -space-y-5">
      {StackData.map((stackA, index) => {
        const IconComponent = stackA.Icon;
        return (
          <Card
            key={index}
            className="border-none bg-transparent p-4 shadow-none">
            <CardContent className="p-0">
              <div className="flex items-center gap-x-3 w-full">
                <Avatar className="rounded-full flex bg-background/20 border size-10 items-center justify-center">
                  <IconComponent className="w-5 h-5" />
                </Avatar>
                <div className="flex items-center gap-x-1 ">
                  <h2>{stackA.title}</h2>
                  <p className="text-muted-foreground">{stackA.Description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
