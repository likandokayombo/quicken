"use client"

import NumberTicker from "@/components/fancy/text/basic-number-ticker"

const NumberTickerDemo = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <div className="p-10 flex w-dvw h-dvh justify-center items-center bg-white">
      <p className="w-full text-7xl md:text-9xl flex justify-center font-azeret-mono text-[#1f464d]">
        <NumberTicker
          from={0}
          target={100}
          autoStart
          transition={{ duration: 3.5, type: "tween", ease: "easeInOut" }}
          onComplete={onComplete}
        />
        %
      </p>
    </div>
  )
}

export default NumberTickerDemo
