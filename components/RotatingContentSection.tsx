"use client";

import { useRef, useEffect } from "react";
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

  // 初始化方块圆形排列 - 前半部分正向旋转，后半部分反向旋转
  useEffect(() => {
    if (!squaresRef.current.length) return;

    const halfSquares = Math.floor(squaresRef.current.length / 2);

    squaresRef.current.forEach((square, index) => {
      if (!square) return;

      const angle = rotatingSquaresConfig.rotationAngle * index;
      const rotation = index < halfSquares 
        ? angle 
        : -rotatingSquaresConfig.rotationAngle * (index - halfSquares + 1);
      
      square.style.transform = `rotate(${rotation}deg)`;
    });
  }, []);

  // GSAP 滚动动画
  useGSAP(
    () => {
      if (!rotateWrapperRef.current || !squaresRef.current.length) return;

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
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[1500px] bg-bg-light p-standard-padding pb-[500px] overflow-hidden flex flex-col items-center"
    >
      {/* 描述文本 - 左上角固定 */}
      <div className="absolute top-standard-padding left-standard-padding z-10">
        <h2 className="text-2xl font-bold text-red font-primary mb-4">
          Small Title
        </h2>
        <p className="w-[350px] text-sm font-normal leading-4 font-secondary">
          Before 1961, International Harvester built tools that helped build,
          feed, and defend America. Then they shifted gears, producing sport
          utility vehicles that soon found a place in American driveways. The
          grit that defined the first generation of tractors and tools for the
          field translated seamlessly into a new era. That same ruggedness still
          drives Scout Motors today.
        </p>
      </div>

      {/* 中央大标题 - 背景层，在方块下方 */}
      <div className="flex flex-col items-center justify-center z-1 pointer-events-none leading-[1em] text-[408px] font-primary font-bold uppercase text-center relative mt-[100px]">
        <h2 className="animated-title">Be Where</h2>
        <h2 className="animated-title">The People</h2>
      </div>

      {/* 旋转方块容器 - 前景层，在标题上方 */}
      <div
        ref={rotateWrapperRef}
        className="rotate-wrapper absolute top-[150px] left-1/2 -translate-x-1/2 w-[1400px] h-[1400px] flex justify-center items-center z-10"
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

      {/* 橙色强调标题 */}
      <div className="orange-title animated-title relative -top-[100px] text-[30em] font-primary font-bold  text-center text-primary-dark z-10">
        Hang Out
      </div>
    </section>
  );
}
