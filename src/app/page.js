import Footer from "@/src/components/layouts/Footer";
import Header from "@/src/components/layouts/Header";
import Topbar from "@/src/components/layouts/Topbar";
import BestSeller from "@/src/components/templates/Home/BestSeller";
import Categories from "@/src/components/templates/Home/Categories";
import Hero from "@/src/components/templates/Home/Hero";
import LastArticles from "@/src/components/templates/Home/LastArticles";
import NewProducts from "@/src/components/templates/Home/NewProducts";
import Offer from "@/src/components/templates/Home/Offer";
import PromoBanner from "@/src/components/templates/Home/PromoBanner";
import Image from "next/image";
import Link from "next/link";


export default async function Home() {


  return (
    <>  
      <Hero />
      <div className="container mx-auto">
        <Categories />
      </div>
      <PromoBanner
        img_1={"/images/banner/banner-1.webp"}
        img_2={"/images/banner/banner-1.webp"}
      />
      <Offer />
      <BestSeller />
      <section className="py-10">
        <div className="container  mx-auto">
          <Link href={"/"}>
            <Image
              src={"/images/banner.webp"}
              width={1500}
              height={230}
              className="w-full h-auto min-h-[110px] rounded-xl"
              objectFit="center"
              quality={100}
              alt="Banner Image"
            />
          </Link>
        </div>
      </section>
      <NewProducts />
      <PromoBanner
        img_1={"/images/banner/banner-3.png"}
        img_2={"/images/banner/banner-4.png"}
      />
      <LastArticles />
    </>
  );
}
