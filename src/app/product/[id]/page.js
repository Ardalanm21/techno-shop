import BreadCrumb from "@/src/components/templates/Product/BreadCrumb";
import Detail from "@/src/components/templates/Product/Detail";
import Gallery from "@/src/components/templates/Product/Gallery";
import MoreProduct from "@/src/components/templates/Product/MoreProduct";
import Tabs from "@/src/components/templates/Product/Tabs";
import connectToDB from "@/src/configs/db";
import ProductModel from "@/src/models/Product";
import { redirect } from "next/navigation";
import React from "react";

async function Product({ params }) {
  const {id}  =  await params;
  await connectToDB();
  const product = await ProductModel.findOne({_id:id}).populate("comments");
  

  if (!product) {
    redirect('/');
  }

  const plainProduct = JSON.parse(JSON.stringify(product));


  return (
    <main>
      <div className="container">
        <BreadCrumb productName={product.name}/>
        <div className="grid grid-cols-12 bg-white p-5 rounded-3xl shadow-lg shadow-black/10 border border-secondary/20 gap-3">
          <Gallery productImg={plainProduct.image} />
          <Detail product={plainProduct} />
        </div>
        <div className="0 my-10">
          <Tabs product={plainProduct} />
        </div>
      </div>

      <div className="px-2.5 bg-gradient-to-b from-secondary to-[#3C3C3C00] h-full">
        <div className="pt-10 pb-5">
          <div className="hidden invisible lg:flex lg:visible justify-between items-center p-3 my-4 gap-2">
            <h5 className="px-3 border-s-4 border-primary text-3xl font-black text-white whitespace-nowrap">
              محصولات‌مرتبط
            </h5>
            <div className="py-4 w-full text-center">
              <span className="w-full border-t-4 border-neutral-gray-5 border-dotted h-1 block mx-auto"></span>
            </div>
          </div>
          <MoreProduct />
        </div>
      </div>
    </main>
  );
}

export default Product;
