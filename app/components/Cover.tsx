import Image from "next/image";
import cover from "../../public/workSpcae.webp";
export function Cover() {
  return (
    <div>
      <div className="aspect-auto h-50 rounded-[12px] mt-10 bg-input relative overflow-hidden flex items-center justify-center">
        <Image
          src={cover}
          alt="cover"
          className="w-full h-full object-cover inset-0 absolute z-[1] hover:scale-105 cursor-pointer transition"
          width={1035}
          height={1035}
        />
        <div className="inset-0 absolute z-[2] bg-background/60 transition  hover:bg-background/20 cursor-pointer"></div>
        <div className="relative w-full  z-[3] px-3 py-2 h-full flex flex-col  justify-end">
          <h2 className="tracking-tight leading-4">Our Digital Agency</h2>
          <p className=" tracking-wider text-zinc-300">
            Bring Design, Code, and AI
          </p>
        </div>
      </div>
    </div>
  );
}
