import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import InputButtonDemo from "@/components/form31";

export function Cta() {
  return (
    <Card className="bg-input/30 mt-4 shadow-none">
      <CardContent>
        <CardHeader className="text-center font-semibold text-xl mt-4">
          Personal Newsletters
        </CardHeader>
        <CardDescription className="text-center text-xs md:text-base tracking-wider leading-tight max-w-[300px] mx-auto">
          Sharing thoughts,ideas,updates of my stack once per mounth
        </CardDescription>
        <form action="" className="my-6 mt-8 max-w-[300px] mx-auto">
          <InputButtonDemo />
        </form>
      </CardContent>
    </Card>
  );
}
