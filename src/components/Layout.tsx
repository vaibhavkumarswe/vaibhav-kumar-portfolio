import { ReactNode } from "react";
import { Navigation } from "./Navigation";
import { CustomCursor } from "./CustomCursor";
import { motion } from "framer-motion";
import BackgroundAnimation from "./BackgroundAnimation";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* <CustomCursor /> */}
      <Navigation />

      <main className="pt-20">{children}</main>
      <Footer />
    </div>
  );
};
