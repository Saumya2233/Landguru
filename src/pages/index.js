import Image from "next/image";
import Tutorial from '../components/home/Tutorial';
import Hero from '../components/home/Hero';
import Stats from "@/components/home/Status";
import Courses from "@/components/home/Courses";
import Cta from "@/components/home/Cta"
import Pricing from "@/components/home/Pricing";
import Featured from "@/components/home/Featured";
import Faq from "@/components/home/Faq";


export default function Home() {
  return (
    <>
    <Hero/>
  <Tutorial/>
  <Stats/>
  <Courses/>
  <Cta/>
  <Pricing/>
  <Featured/>
  <Faq/>

    </>
  );
}
