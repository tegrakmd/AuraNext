import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Instagram, TwitchIcon, Twitter, Youtube } from "lucide-react";
import { ProfileData, SocialData } from "../lib/data";
import { memo } from "react";

// ========= Icons Mapping =========== //
const iconMap = {
  Instagram,
  TwitchIcon,
  Twitter,
  YouTube: Youtube,
} as const;

const Pprofil = memo(() => {
  return (
    <section>
      {ProfileData.map((tegra) => (
        <div key={tegra.id} className="space-y-3">
          <Avatar className="mx-auto rounded-full w-full h-full object-cover size-12 border bg-gradient-to-t from-input/90">
            <AvatarImage
              src={tegra.profil}
              alt={`${tegra.name} profile picture`}
            />
            <AvatarFallback>{tegra.fallback}</AvatarFallback>
          </Avatar>
          <div className="text-center leading-tight max-w-[300px] mx-auto">
            <h1 className="font-semibold text-lg">{tegra.name}</h1>
            <span className="truncate text-muted-foreground w-full text-balance text-sm">
              {tegra.description}
            </span>
          </div>
          <div className="flex items-center justify-center space-x-2 mx-auto w-full mt-4 *:rounded-full *:bg-input/30 *:text-muted-foreground *:px-3 *:py-1 *:text-sm">
            {SocialData.map((social) => {
              const IconComponent =
                iconMap[social.icon as keyof typeof iconMap];
              return (
                <Badge key={social.id} variant="outline">
                  {IconComponent && <IconComponent className="w-3 h-3" />}
                  <span className="ml-1">{social.followers}</span>
                </Badge>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
});

Pprofil.displayName = "Pprofil";

export { Pprofil };
