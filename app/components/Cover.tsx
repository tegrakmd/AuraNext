import Image from "next/image";
import cover from "../../public/workSpcae.webp";
export function Cover() {
  return (
    <div>
      <div className="aspect-auto h-50 rounded-[12px] mt-10 bg-input relative overflow-hidden flex items-center justify-center">
        <Image
          src={cover}
          alt="Our Digital Agency - Bring Design, Code, and AI"
          className="w-full h-full object-cover inset-0 absolute z-[1] hover:scale-105 cursor-pointer transition"
          width={1035}
          height={580}
          priority
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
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
