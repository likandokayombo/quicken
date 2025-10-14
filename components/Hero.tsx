// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollingWaveform } from "@/components/ui/waveform";

// export default function Hero() {
//   const titleRef = useRef<HTMLHeadingElement | null>(null);
//   const subtitleRef = useRef<HTMLParagraphElement | null>(null);

//   useEffect(() => {
//     if (!titleRef.current || !subtitleRef.current) return;

//     // Split text manually
//     const words = titleRef.current.textContent?.split(" ") ?? [];
//     titleRef.current.innerHTML = words
//       .map(
//         (word) =>
//           `<span class="word inline-block mr-2 overflow-hidden">${[...word]
//             .map((char) => `<span class="char inline-block">${char}</span>`)
//             .join("")}</span>`
//       )
//       .join("");

//     // Create timeline for smooth sequencing
//     const tl = gsap.timeline();

//     tl.from(".word .char", {
//       yPercent: 100,
//       opacity: 0,
//       duration: 1.2,
//       ease: "power4.out",
//       stagger: 0.03,
//     }).from(
//       subtitleRef.current,
//       {
//         yPercent: 50,
//         opacity: 0,
//         duration: 1,
//         ease: "power2.out",
//       },
//       "-=0.5" // start subtitle animation slightly before title finishes
//     );
//   }, []);

//   return (
//     <section className="relative flex flex-col items-center justify-center h-screen text-center bg-gradient-to-b from-black to-gray-900 overflow-hidden px-4">
//       <h1
//         ref={titleRef}
//         className="text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1]"
//       >
//         Auraline
//       </h1>

//       <p
//         ref={subtitleRef}
//         className="mt-4 text-lg md:text-xl text-gray-300 max-w-xl"
//       >
//         Where audio meets motion — storytelling that speaks, moves, and flows.
//       </p>

//       <div className="mt-10 w-full max-w-md">
//         <ScrollingWaveform
//           height={80}
//           barWidth={3}
//           barGap={2}
//           speed={30}
//           fadeEdges={true}
//           barColor="#4ade80"
//         />
//       </div>
//     </section>
//   );
// }







"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (titleRef.current && subtitleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: -50 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
      );

      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.5, delay: 0.5, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <section className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-900 to-blue-800 text-white text-center px-4">
      <h1 ref={titleRef} className="text-5xl md:text-6xl font-bold mb-4">
        Animate Anything with GSAP
      </h1>
      <p ref={subtitleRef} className="text-xl md:text-2xl max-w-xl">
        GSAP makes it easy to create high-performance animations in your Next.js apps.
      </p>
    </section>
  );
}
