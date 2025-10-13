import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Umbrella, TreePine, Droplets, LucideIcon } from "lucide-react";
import { memo } from "react";
// ========= Data =========== //
// ========= Data =========== //
interface GroupAItem {
  Icon: LucideIcon;
  title: string;
  Description: string;
  link: string;
}
const GroupAdata: GroupAItem[] = [
  {
    Icon: Umbrella,
    title: "Umbrella",
    Description: "Find my blog,stack, and more !",
    link: "www.instagram.com",
  },
  {
    Icon: TreePine,
    title: "TreePine",
    Description: "Find my blog,stacks, and more !",
    link: "www.instagram.com",
  },
  {
    Icon: Droplets,
    title: "Droplets",
    Description: "Find my blog,stackq, and more !",
    link: "www.instagram.com",
  },
];
const GroupA = memo(() => {
  return (
    <div className="mt-4 space-y-4">
      {GroupAdata.map((groupA) => {
        const IconComponent = groupA.Icon;
        return (
          <Card
            key={groupA.title}
            className="rounded-[12px] bg-input/30 p-4 border shadow-none hover:bg-input/40 transition-colors">
            <Link href={groupA.link} aria-label={`Visit ${groupA.title}`}>
              <CardContent className="p-0">
                <div className="flex items-center gap-x-3 w-full">
                  <Avatar className="rounded-full flex bg-input/30 border size-10 items-center justify-center bg-gradient-to-t from-input/90">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </Avatar>
                  <div className="space-y-0.5 text-xs">
                    <h2 className="font-semibold text-sm">{groupA.title}</h2>
                    <p className="text-muted-foreground">
                      {groupA.Description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Link>
          </Card>
        );
      })}
    </div>
  );
});

GroupA.displayName = "GroupA";

export { GroupA };
