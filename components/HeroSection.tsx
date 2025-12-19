"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftSectionRef = useRef<HTMLDivElement>(null);
  const rightSectionRef = useRef<HTMLDivElement>(null);
  const videoOverlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    console.log(sectionRef.current?.clientHeight);
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "50% 50%",
        end: "250% top",
        scrub: 1.2,
        markers: true,
      },
    });
  });

  return (
    <div
      ref={sectionRef}
      className="w-full h-screen overflow-hidden sticky top-0"
    >
      {/* 视频背景 */}
      <div
        ref={videoOverlayRef}
        className="absolute inset-0 bg-black/30 z-1 opacity-0"
      ></div>
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        muted
        playsInline
        autoPlay
        preload="auto"
      >
        <source
          src="https://hihotest2.co.nz/hihobanner/assets/main_comp_super_fast.mp4"
          type="video/mp4"
        />
      </video>

      {/* 内容容器 */}
      <div className="relative flex flex-row w-full h-full items-center justify-between p-[3%] gap-8 font-primary">
        {/* 左侧列 */}
        <div
          ref={leftSectionRef}
          className="relative w-full h-full flex flex-col justify-center font-primary text-primary-dark text-[192px] uppercase font-bold"
        >
          <div className="bg-amber-200 leading-[1em] overflow-hidden">
            <h2 className="relative">Good</h2>
          </div>
          <div className="bg-amber-200 leading-[1em] overflow-hidden">
            <h2 className="relative">For...</h2>
          </div>
        </div>

        {/* 右侧列 */}
        <div
          ref={rightSectionRef}
          className="relative w-full h-full bg-red-200 flex flex-col items-center justify-center"
        >
          section right
        </div>
      </div>
    </div>
  );
}
