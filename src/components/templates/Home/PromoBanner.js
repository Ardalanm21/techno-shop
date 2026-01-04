import Image from "next/image";
import Link from "next/link";
import React from "react";

function PromoBanner({img_1, img_2}) {
  return (
    <section className="py-10">
      <div className="container mx-auto">
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-12 md:col-span-6" data-aos="fade-left">
            <Link href={'/'} className="w-full">
                <Image quality={100} src={img_1} objectFit="contain" className="w-full rounded-3xl" width={520} height={160} alt="Banner Image" />
            </Link>
          </div>
          <div className="col-span-12 md:col-span-6" data-aos="fade-right">
            <Link href={'/'} className="w-full">
                <Image quality={100} src={img_2} objectFit="contain" className="w-full rounded-3xl" width={520} height={160} alt="Banner Image" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
