import { FloatingHeader } from "@/components/floating-header";
import { HeroHeader } from "@/components/hero-section-2";
import { Footerdemo } from "@/components/ui/footer-section";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <HeroHeader />
      <div className="mb-15">{children} </div>
      <div className="block">
        <Footerdemo />
      </div>
    </>
  );
};

export default layout;
