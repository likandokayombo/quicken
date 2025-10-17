

"use client"

import { useState } from "react"
import Hero from "@/components/Hero"
import NumberTickerDemo from "@/components/fancy/text/basic-number-ticker-demo"
import StackingCardsDemo from "@/components/fancy/blocks/stacking-cards-demo"

export default function Home() {
  const [showTicker, setShowTicker] = useState(true)

  return (
    <main>
      {showTicker ? (
        <NumberTickerDemo onComplete={() => setShowTicker(false)} />
      ) : (
          <>
            <Hero />
            <StackingCardsDemo />
          </>
      )}
    </main>
  )
}
