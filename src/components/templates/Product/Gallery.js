"use client"
import React from "react";
import ImageGallery from "react-image-gallery";
// import stylesheet if you're not already using CSS @import
import "react-image-gallery/styles/css/image-gallery.css";

function Gallery({productImg}) {
  const images = [
    {
      original: productImg,
      thumbnail: productImg,
    },
    {
      original: productImg,
      thumbnail: productImg,
    },
    
    
    
  ];
  console.log("Images =>",productImg);
  
  return (
    <div className="col-span-12 lg:col-span-4">
      <ImageGallery
        items={images}
        showNav={false}
        showPlayButton={false}
        thumbnailPosition="bottom"
        lazyLoad="true"
        showBullets
        useTranslate3D={true}
      />
    </div>
  );
}

export default Gallery;
