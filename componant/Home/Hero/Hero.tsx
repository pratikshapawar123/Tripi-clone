import SearchBox from "@/componant/Helper/SearchBox";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (

    <div className="relative w-full h-screen">
      <div className="absolute inset-0 bg-gray-800 opacity-70"></div>
      {/* Hero image */}
      <Image
        src="/image/hero.jpg"
        alt="Hero image"
        fill   // fills the parent container
        className="object-cover -z-10" // send image behind overlay
        priority
      />

      {/*text content*/}
      <div className="absolute inset-0 z-[100] flex items-center justify-center">
        <div className="flex flex-col items-center text-center">
          <div>
            <h1 className="text-[25px] md:text-[35px] lg:text-[45px] tracking-[0.7rem] text-white font-bold uppercase">
              Let's Enjoy The Nature
            </h1>
            <p className="md:textbase text-center text-lg text-white font-normal [word-spacing:5px]">Get the best prices  on 2,00,000+ properties,worldwide</p>
          </div>
          {/*searchbox*/}
          <SearchBox />
          <Link
        href="#"
        className="group relative rounded px-20 py-3 md:px-[13px] 
                   bg-rose-600 text-white transition-all duration-300 
                   ease-out hover:bg-gradient-to-r hover:from-rose-600 hover:to-pink-500
                   overflow-hidden"
      >
        Search
        <span
          className="absolute top-0 left-[-100%] w-1/3 h-ful7 
                     bg-white opacity-20 rotate-12 
                     transition-all duration-700 ease-out 
                     group-hover:left-[120%]"
        ></span>
      </Link>

        </div>


      </div>

    </div>
  );
}
