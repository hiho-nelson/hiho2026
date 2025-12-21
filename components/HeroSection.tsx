"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { heroFeatureList } from "@/constants/homePage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoOverlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 1. 瞬间设置所有初始状态并恢复可见
      gsap.set(".hero-content", { autoAlpha: 1 });
      gsap.set(".hero-title", { y: "100%" });
      gsap.set(".hero-item", { y: 100, opacity: 0 });

      // 2. 视频遮罩渐显动画
      gsap.to(videoOverlayRef.current, {
        opacity: 0.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          toggleActions: "play none none reverse",
        },
      });

      // 3. 主体内容时间轴
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "50% 50%",
          end: "250% top",
          scrub: 1.2,
        },
      });

      tl.to(
        ".hero-title",
        { y: "0%", stagger: 0.2, duration: 1, ease: "power2.out" },
        0.3
      )
        .fromTo(".hero-list", { y: 500 }, { y: -230, duration: 2 }, 0.2)
        .to(
          ".hero-item",
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.5,
            ease: "power2.out",
          },
          0.2
        )
        .to(
          ".hero-item:not(:last-child)",
          {
            y: -100,
            opacity: 0,
            stagger: 0.15,
            duration: 0.7,
            ease: "power2.out",
          },
          1.7
        )
        .to(
          ".hero-item:last-child",
          {
            x: -200,
            duration: 1,
            ease: "power2.inOut",
          },
          2.0
        );
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <>
      <section
        ref={sectionRef}
        className="w-full h-screen overflow-hidden sticky top-0"
      >
        <div
          ref={videoOverlayRef}
          className="absolute inset-0 bg-black z-1 opacity-0"
        />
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

        <div className="hero-content invisible relative z-2 flex flex-col md:flex-row w-full h-full items-center justify-between p-4 md:p-[3%] font-primary">
          {/* 左侧列 */}
          <div className="relative w-full h-full flex flex-col justify-center font-primary text-primary-dark text-[48px] md:text-[192px] uppercase font-bold leading-[0.8em]">
            <div className="overflow-hidden">
              <h2 className="hero-title relative">Good</h2>
            </div>
            <div className="overflow-hidden">
              <h2 className="hero-title relative">For...</h2>
            </div>
          </div>

          {/* 右侧列 */}
          <div className="relative w-full h-full flex flex-col justify-center font-primary text-[48px] md:text-[192px] uppercase font-bold text-white leading-[0.8em]">
            <ul className="hero-list">
              {heroFeatureList.map((feature, index) => (
                <li key={index} className="hero-item">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 滚动空间占位符 - 作为组件的一部分，但不影响视觉 */}
      <div className="h-[250vh]" aria-hidden="true" />
    </>
  );
};

export default HeroSection;
