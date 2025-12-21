"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { rotatingSquaresConfig } from "@/constants/homePage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function RotatingContentSection() {
  // Refs
  const sectionRef = useRef<HTMLDivElement>(null);
  const rotateWrapperRef = useRef<HTMLDivElement>(null);
  const squaresRef = useRef<HTMLDivElement[]>([]);

  // 生成方块数据 - 使用配置中的图片循环填充
  const squares = Array.from(
    { length: rotatingSquaresConfig.totalSquares },
    (_, i) => ({
      id: i,
      imageUrl: rotatingSquaresConfig.images[i % rotatingSquaresConfig.images.length],
    })
  );

  // 使用 GSAP matchMedia 处理响应式动画
  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // 创建 matchMedia 实例
      const mm = gsap.matchMedia();

      // 桌面端：设置完整的滚动动画
      mm.add("(min-width: 768px)", () => {
        if (!rotateWrapperRef.current || !squaresRef.current.length || !sectionRef.current) return;

        // 初始化方块圆形排列
        const halfSquares = Math.floor(squaresRef.current.length / 2);
        squaresRef.current.forEach((square, index) => {
          if (!square) return;

          const angle = rotatingSquaresConfig.rotationAngle * index;
          const rotation = index < halfSquares 
            ? angle 
            : -rotatingSquaresConfig.rotationAngle * (index - halfSquares + 1);
          
          square.style.transform = `rotate(${rotation}deg)`;
        });

        const trigger = sectionRef.current;
        const scrollConfig = {
          trigger,
          start: "top bottom",
          end: "bottom top",
          scrub: 2.5,
        };

        // 1. 方块容器旋转动画
        gsap.to(rotateWrapperRef.current, {
          rotation: rotatingSquaresConfig.rotationDegrees / 5,
          scrollTrigger: scrollConfig,
        });

        // 2. 方块高度动态变化
        ScrollTrigger.create({
          ...scrollConfig,
          onUpdate: (self) => {
            const newHeight = rotatingSquaresConfig.heightBase + 
                             self.progress * rotatingSquaresConfig.heightMax;
            squaresRef.current.forEach((square) => {
              if (square) square.style.height = `${newHeight}%`;
            });
          },
        });

        // 3. 标题进入动画
        gsap.from(".animated-title", {
          y: 120,
          duration: 1,
          scrollTrigger: {
            trigger,
            start: "50% 80%",
            end: "70% center",
            scrub: 1.5,
          },
          stagger: {
            amount: 0.5,
            from: "start",
            ease: "power1.inOut",
          },
        });
      });

      // 移动端：简单的淡入动画（可选）
      mm.add("(max-width: 767px)", () => {
        // 移动端可以设置简单的动画，或者不设置任何动画
        gsap.from(".animated-title", {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          stagger: {
            amount: 0.3,
            from: "start",
          },
        });

        gsap.from(".square-mobile", {
          opacity: 0,
          y: 30,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
          stagger: {
            amount: 0.4,
            from: "start",
          },
        });
      });

      // 清理：当组件卸载时，revert 所有 matchMedia 动画
      return () => {
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-bg-light overflow-hidden flex flex-col items-center
                 h-auto min-h-[800px] md:h-[1500px] 
                 p-4 md:p-standard-padding 
                 pb-20 md:pb-[500px]"
    >
      {/* 描述文本 - 移动端顶部，桌面端左上角 */}
      <div className="w-full md:absolute md:top-standard-padding md:left-standard-padding z-10 mb-6 md:mb-0">
        <h2 className="text-lg md:text-2xl font-bold text-red font-primary mb-2 md:mb-4">
          Small Title
        </h2>
        <p className="w-full md:w-[350px] text-xs md:text-sm font-normal leading-5 md:leading-4 font-secondary">
          Before 1961, International Harvester built tools that helped build,
          feed, and defend America. Then they shifted gears, producing sport
          utility vehicles that soon found a place in American driveways. The
          grit that defined the first generation of tractors and tools for the
          field translated seamlessly into a new era. That same ruggedness still
          drives Scout Motors today.
        </p>
      </div>

      {/* 中央大标题 - 移动端更小，桌面端保持原样 */}
      <div className="flex flex-col items-center justify-center z-1 pointer-events-none 
                      leading-[0.9em] md:leading-[1em] 
                      text-[80px] md:text-[408px] 
                      font-primary font-bold uppercase text-center 
                      relative mt-8 md:mt-[100px] mb-8 md:mb-0">
        <h2 className="animated-title">Be Where</h2>
        <h2 className="animated-title">The People</h2>
      </div>

      {/* 移动端：网格布局 */}
      <div className="md:hidden w-full max-w-[600px] grid grid-cols-2 gap-3 px-4 mb-8 z-10">
        {squares.slice(0, 8).map((square) => (
          <div
            key={square.id}
            className="square-mobile bg-white w-full aspect-3/4 p-2 rounded-[5px] overflow-hidden"
          >
            <div
              className="square-image w-full h-full bg-gray-400 bg-cover bg-center bg-no-repeat rounded-[3px]"
              style={{ backgroundImage: `url(${square.imageUrl})` }}
            />
          </div>
        ))}
      </div>

      {/* 桌面端：旋转方块容器 */}
      <div
        ref={rotateWrapperRef}
        className="hidden md:flex rotate-wrapper absolute top-[150px] left-1/2 -translate-x-1/2 
                   w-[1400px] h-[1400px] justify-center items-center z-10"
      >
        {squares.map((square, index) => (
          <div
            key={square.id}
            ref={(el) => {
              if (el) squaresRef.current[index] = el;
            }}
            className="square absolute w-[220px] h-[85%] origin-center flex flex-col gap-2 p-2"
          >
            <div className="square-content bg-white w-full h-[300px] p-[10px] relative rounded-[5px] overflow-hidden">
              <div
                className="square-image w-full h-full bg-gray-400 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${square.imageUrl})` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 橙色强调标题 - 移动端更小 */}
      <div className="orange-title animated-title relative 
                      text-[80px] md:text-[30em] 
                      font-primary font-bold text-center text-primary-dark 
                      z-10 mt-4 md:-top-[100px] leading-[0.9em] md:leading-[1em]">
        Hang Out
      </div>
    </section>
  );
}
