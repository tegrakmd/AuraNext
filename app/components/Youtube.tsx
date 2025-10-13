import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

// ========= Types =========== //
interface YoutubeItem {
  profil: string;
  coverImage: string;
  title: string;
  Description: string;
  link: string;
}
// ========= Data =========== //
const YoutubeData: YoutubeItem[] = [
  {
    profil: "/tegrakmd.webp",
    coverImage: "/webdesign.webp",
    title: "Latest Video",
    Description: "Find my blog,stack, and more !",
    link: "www.instagram.com",
  },
];
export function YoutubeLast() {
  return (
    <div className="mt-4 space-y-4">
      {YoutubeData.map((youtubeA, index) => (
        <Card
          key={index}
          className=" bg-input/30 p-4 relative rounded-[12px] shadow-none">
          <CardContent className="p-0 space-y-4">
            <div className="flex items-center gap-x-3 w-full">
              <div className="relative w-fit ">
                <Avatar className="size-10 border-transparent ring-border ring-2">
                  <AvatarImage src={youtubeA.profil} alt={youtubeA.title} />
                  <AvatarFallback>HR</AvatarFallback>
                </Avatar>
                <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full ring-3 ring-border bg-pink-600 dark:bg-pink-400"></span>
              </div>
              <div className="space-y-0.5 ">
                <h2 className="font-semibold text-md">{youtubeA.title}</h2>
              </div>
            </div>
            <div>
              <div className="aspect-video w-full rounded-md  bg-input relative overflow-hidden flex items-center justify-between">
                <Image
                  src={youtubeA.coverImage}
                  alt="Latest Video - YouTube Channel"
                  width={1035}
                  height={580}
                  className="size-full object-cover inset-0 absolute z-[0] hover:scale-105 cursor-pointer transition"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                />
                <div className="inset-0 absolute z-10 bg-background/20 transition  hover:bg-background/10 cursor-pointer"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
