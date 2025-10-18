





"use client";

import { useRef, useState } from "react";
import { Bug, BugOff } from "lucide-react";
import BoxCarousel, { type BoxCarouselRef, type CarouselItem } from "@/components/fancy/carousel/box-carousel";
import Image from "next/image";

// Carousel items
const carouselItems: CarouselItem[] = [
  {
    id: "1",
    type: "image",
    src: "https://cdn.cosmos.so/778d0640-d4b8-45b4-8bbe-862e759c231d?format=jpeg",
    alt: "Blurry poster",
  },
  {
    id: "2",
    type: "image",
    src: "https://cdn.cosmos.so/27ac2696-1f2b-498e-8d3d-11f2dd358ab9?format=jpeg",
    alt: "Abstract blurry figure",
  },
  {
    id: "3",
    type: "image",
    src: "https://cdn.cosmos.so/c48b739d-202d-4340-ab6b-afa34f0d7142?format=jpeg",
    alt: "Long exposure photo of a person",
  },
  {
    id: "4",
    type: "image",
    src: "https://cdn.cosmos.so/5332f9ac-7823-4635-871d-d4b3032e1c62?format=jpeg",
    alt: "Blurry portrait photo of a person",
  },
];

export default function Hero() {
  const carouselRef = useRef<BoxCarouselRef>(null);
  const [debug, setDebug] = useState(false);

  const handleNext = () => carouselRef.current?.next();
  const handlePrev = () => carouselRef.current?.prev();
  const toggleDebug = () => setDebug(!debug);

  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-background to-muted/30 overflow-hidden px-4 sm:px-6">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent blur-3xl" />

      {/* Headline */}
      <div className="z-10 text-center space-y-4 sm:space-y-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
          Immersive <span className="text-primary">Visual Experience</span>
        </h1>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-xl sm:max-w-2xl mx-auto">
          Dive into dynamic design powered by our <strong>Box Carousel</strong> — responsive and beautiful on any screen.
        </p>
      </div>

      {/* Carousel */}
      <div className="z-10 mt-8 sm:mt-12 flex flex-col items-center gap-4 sm:gap-6 w-full max-w-5xl">
        <div className="relative w-full flex justify-center">
          <button
            onClick={toggleDebug}
            className="absolute -top-10 left-0 p-1.5 border border-black text-black rounded-full cursor-pointer hover:bg-gray-100 active:scale-95 transition-all"
            title={debug ? "Debug Mode: ON" : "Debug Mode: OFF"}
          >
            {debug ? <Bug size={12} /> : <BugOff size={12} />}
          </button>

          <BoxCarousel
            ref={carouselRef}
            items={carouselItems}
            width={250}
            height={180}
            className="w-[200px] h-[140px] sm:w-[250px] sm:h-[180px] md:w-[350px] md:h-[250px] lg:w-[400px] lg:h-[300px] xl:w-[500px] xl:h-[350px]"
            direction="right"
            debug={debug}
            enableDrag
            perspective={1000}
            onIndexChange={(i) => console.log("Active index:", i)}
          >
            {carouselItems.map((item) =>
              item.type === "image" ? (
                <div key={item.id} className="relative w-full h-full">
                  <Image
                    src={item.src}
                    alt={item.alt || ""}
                    fill
                    className="object-cover"
                    loading="lazy" // Lazy loading here
                  />
                </div>
              ) : null
            )}
          </BoxCarousel>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={handlePrev}
            className="px-2 sm:px-3 py-1 text-xs sm:text-sm border border-black text-black rounded-[5px] hover:bg-gray-100 active:scale-95"
          >
            Prev
          </button>
          <button
            onClick={handleNext}
            className="px-2 sm:px-3 py-1 text-xs sm:text-sm border border-black text-black rounded-[5px] hover:bg-gray-100 active:scale-95"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
