import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Instagram, TwitchIcon, Twitter, Youtube } from "lucide-react";
import { ProfileData, SocialData } from "../lib/data";

// ========= Icons Mapping =========== //
const iconMap = {
  Instagram: Instagram,
  TwitchIcon: TwitchIcon,
  Twitter: Twitter,
  YouTube: Youtube,
};

export function Pprofil() {
  return (
    <section>
      {ProfileData.map((tegra, index: number) => (
        <div key={index} className="space-y-3">
          <Avatar className="mx-auto rounded-full w-full h-full object-cover size-12 border bg-gradient-to-t from-input/90">
            <AvatarImage src={tegra.profil} alt={tegra.name} />
            <AvatarFallback>{tegra.fallback}</AvatarFallback>
          </Avatar>
          <div className=" text-center leading-tight max-w-[300px] mx-auto">
            <h1 className="">{tegra.name}</h1>
            <span className="truncate font-semi text-muted-foreground w-full text-balance ">
              {tegra.description}
            </span>
          </div>
          <div className="flex items-center justify-center space-x-2 mx-auto w-full mt-4  *:rounded-full *:bg-input/30 *:text-muted-foreground *:px-3 *:py-1 *:text-sm ">
            {SocialData.map((social) => {
              const IconComponent =
                iconMap[social.icon as keyof typeof iconMap];
              return (
                <Badge key={social.id} variant={"outline"}>
                  {IconComponent && <IconComponent />}
                  {social.followers}
                </Badge>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
