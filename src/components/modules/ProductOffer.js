"use client";
import {  toPersianDigits } from "@/src/utils/helpers";
import { PlusIcon } from "@heroicons/react/20/solid";
import { EyeIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import DetailProductModal from "@/src/components/layouts/DetailProductModal";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { CartContext } from "@/src/context/CartContext";


function ProductOffer() {
  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(1);
  const {addToCart} = useContext(CartContext)

  const onClose = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const getProduct = async () => {
      const res = await fetch("/api/product");
      const data = await res.json();
      setProducts(data);
    };
    getProduct();
  }, []);

  
  return (
    <>
      <div className="col-span-12 lg:col-span-8 h-full" data-aos="fade-left">
        <Swiper
          spaceBetween={10}
           breakpoints={{
              320: {
                slidesPerView: 1.50,
              },
              640: {
                slidesPerView: 2.50,
              },
              // 992: {
              //   slidesPerView: 3.25,
              // },
            }}
          navigation={true}
          modules={[Navigation]}
          className="swiper-category h-full p-3"
        >
          {products.map((product) => (
            <SwiperSlide >
              <Link href={`/product/${product._id}`} className=" p-2 h-full w-full! flex flex-col transition-all duration-200 ease-in cursor-pointer bg-white rounded-2xl shadow-md shadow-black/10 hover:border hover:border-primary">
                <div className="p-2">
                  <Image
                    src={product.image}
                    className="lg:size-full size-[237px]"
                    width={300}
                    height={300}
                    objectFit="contain"
                    alt="Offer_Product Image"
                  />
                </div>

                {/* ---------- Product-Detail ----------- */}
                <div className="p-2">
                  <h3 className="text-color_text text-sm  line-clamp-2">
                    {" "}
                    {product.name}
                  </h3>
                  <div className="flex flex-col my-5">
                    <span className="lg:text-lg text-primary font-bold">
                      {toPersianDigits(product.price)}
                      <small className="">تومان</small>
                    </span>
                  </div>
                </div>
                {/* ------------Buttons---------- */}
                <div className="relative flex items-center gap-2 mt-5 overflow-hidden">
                  <div
                    className="relative group  bg-primary w-12 overflow-hidden text-white h-12 rounded-xl flex justify-center items-center font-bold hover:w-full hover:justify-start hover:shadow-lg hover:shadow-link_hover transition-all duration-150 ease-in-out hover:shrink-0"
                    
                  >
                    <span className="w-12 flex items-center justify-center transition-all duration-150 ease-in">
                      <ShoppingCartIcon
                        strokeWidth={2}
                        className="size-5 font-bold"
                        fontWeight={"bold"}
                      />
                    </span>
                    <span onClick={() => addToCart(product, count)} className="absolute top-0 bottom-0 right-12 m-auto flex items-center whitespace-nowrap w-[calc(100%-50px)] text-sm font-bold transition-all duration-150 ease-in-out">
                      افزودن به سبد&zwnj;خرید
                      <PlusIcon className="size-5 text-white font-bold" />
                    </span>
                  </div>
                  {/* ---------Quick-View------- */}
                  <span
                    onClick={() => setIsOpen(true)}
                    className="flex items-center text-color_text text-sm font-bold gap-1  h-12 w-[calc(100%-52px)] bg-primary_hover rounded-xl justify-center whitespace-nowrap hover:bg-primary hover:text-white group transition-all duration-200"
                  >
                    <EyeIcon
                      className=" size-5 text-primary group-hover:text-white"
                      strokeWidth={2}
                    />
                    <span className="hidden sm:block">

                    مشاهده سریع
                    </span>
                  </span>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {/* ----Quick-ViewModal------ */}
      <DetailProductModal isOpen={isOpen} onClose={onClose} />
    </>
  );
}

export default ProductOffer;
