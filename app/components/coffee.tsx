import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { CoffeeIcon } from "lucide-react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

// ========= Types =========== //
interface GroupItem {
  Icon: LucideIcon;
  title: string;
  description: string;
  link: string;
}

// ========= Data =========== //
const GroupeAdata: GroupItem[] = [
  {
    Icon: CoffeeIcon,
    title: "Coffee Setup",
    description: "Find my blog, stack, and more!",
    link: "https://www.instagram.com",
  },
];
export function Coffee() {
  return (
    <div className="mt-4 space-y-4">
      {GroupeAdata.map((item, index) => {
        const IconComponent = item.Icon;
        return (
          <Card
            key={index}
            className="rounded-[12px] bg-input/30 p-4 shadow-none">
            <Link href={item.link}>
              <CardContent className="p-0">
                <div className="flex items-center gap-x-3 w-full">
                  <Avatar className="rounded-full flex bg-input/30 border size-10 items-center justify-center bg-gradient-to-t from-input/90">
                    <IconComponent className="w-5 h-5" />
                  </Avatar>
                  <div className="space-y-0.5 text-xs">
                    <h2 className="font-semibold text-sm">{item.title}</h2>
                    <p className="text-muted-foreground ">{item.description}</p>
                  </div>
                </div>
              </CardContent>
            </Link>
          </Card>
        );
      })}
    </div>
  );
}
