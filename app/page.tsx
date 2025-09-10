import Destination from "@/componant/Home/Destination/Destination";
import Hero from "@/componant/Home/Hero/Hero";
import Hotel from "@/componant/Home/Hotel/Hotel";
import News from "@/componant/Home/News/News";
import NewsLetter from "@/componant/Home/NewsLetter/NewsLetter";
import Review from "@/componant/Home/Review/Review";
import WhyChoose from "@/componant/Home/WhyChoose/WhyChoose";
import Image from "next/image";

export default function Home() {
  return (
    <div className="text-5x1  text-red-700">
      
          
          <Hero/>
          <Destination/>
          <Hotel/>
          <WhyChoose/>
          <Review/>
          <News/>
          <NewsLetter/>
    </div>
  );
}
