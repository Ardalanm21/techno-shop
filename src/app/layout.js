import "./style/globals.css";
import localFont from "next/font/local";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import AOSInit from "@/src/utils/aos";
import Topbar from "@/src/components/layouts/Topbar";
import Header from "@/src/components/layouts/Header";
import Footer from "@/src/components/layouts/Footer";
import MyApollo from "@/MyApollo";
import ToastProvider from "@/src/components/layouts/Toast";
import { authUser } from "../utils/serverHelper";
import CartProvider from "../context/CartContext";

config.autoAddCss = false;

const myFont = localFont({
  src: [
    {
      path: "./fonts/Peyda/PeydaWebFaNum-Medium.woff2",
      style: "normal",
    },
  ],
});
export const metadata = {
  title: "جیاواز – دموی کالای دیجیتال",
  description: "Techno-shop Project",
  icons: {
    icon: "https://jiawaz-digital.bantaco.ir/wp-content/uploads/2024/09/logo_primary.png",
  },
};

export default async function RootLayout({ children }) {
  const user = await authUser();
  return (
    <CartProvider>
      <html lang="fa" dir="rtl">
        <body className={myFont.className}>
          <MyApollo>
            <AOSInit />
            <div className="container mx-auto">
              <Topbar />
              <Header isLogin={user?.name} />
            </div>
            {children}
            <Footer />
            <ToastProvider />
          </MyApollo>
        </body>
      </html>
    </CartProvider>
  );
}
