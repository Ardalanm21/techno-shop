import Link from "next/link";
import React from "react";


function Topbar() {
  return (
    <div className="w-full py-4 px-1 flex justify-between">
      <div className="text-color_text">
        پشتیبانی تلفنی: <span className="hover:text-primary cursor-pointer">02123456789</span>
      </div>
      <ul className="hidden lg:flex gap-3">
        <li>
          <Link href={'/contact-us'} className="text-sm text-color_text hover:text-primary">
            تماس با ما
          </Link>
        </li>
        <li>
          <Link href={'/'} className="text-sm text-color_text hover:text-primary">
            سوالات متداول
          </Link>
        </li>
        <li>
          <Link href={'/'} className="text-sm text-color_text hover:text-primary">
            وبلاگ
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Topbar;
