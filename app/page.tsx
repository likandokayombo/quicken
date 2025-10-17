

"use client"

import { useState } from "react"
import Hero from "@/components/Hero"
import NumberTickerDemo from "@/components/fancy/text/basic-number-ticker-demo"

export default function Home() {
  const [showTicker, setShowTicker] = useState(true)

  return (
    <main>
      {showTicker ? (
        <NumberTickerDemo onComplete={() => setShowTicker(false)} />
      ) : (
        <Hero />
      )}
    </main>
  )
}
