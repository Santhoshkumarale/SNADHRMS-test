import { useEffect, useState } from 'react'
import AIGlobeHero from './AIGlobeHero'
import { aiCapabilityCards } from '../../data/aiCapabilities'
import {
  SequentialDrop,
  useAISequence,
  AI_SEQ_GLOBE,
  AI_SEQ_FIRST_CARD,
} from '../animations/SequentialDrop'

const STEP_INTERVAL = 420
const CARD_START = AI_SEQ_FIRST_CARD

export default function AISection() {
  const { ref, play, interval } = useAISequence(CARD_START + aiCapabilityCards.length, STEP_INTERVAL)
  const [globeActive, setGlobeActive] = useState(false)

  useEffect(() => {
    if (!play) return
    const ms = AI_SEQ_GLOBE * STEP_INTERVAL + 580
    const timer = window.setTimeout(() => setGlobeActive(true), ms)
    return () => window.clearTimeout(timer)
  }, [play])

  return (
    <section ref={ref} className={`ai-section relative overflow-hidden py-24 lg:py-32 text-white ${play ? 'ai-sequence-play' : ''}`}>
      <div className="ai-section-bg" aria-hidden="true" />
      <div className="ai-section-glow ai-section-glow-left" aria-hidden="true" />
      <div className="ai-section-glow ai-section-glow-right" aria-hidden="true" />

      <SequentialDrop order={0} play={play} interval={interval} className="ai-watermark-wrap">
        <p className="ai-watermark" aria-hidden="true">RIGHTLYHR</p>
      </SequentialDrop>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <SequentialDrop order={1} play={play} interval={interval}>
            <AIGlobeHero active={globeActive} />
          </SequentialDrop>

          <SequentialDrop order={2} play={play} interval={interval}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mt-2 mb-4">
              Smarter HR, Powered by AI
            </h2>
          </SequentialDrop>

          <SequentialDrop order={3} play={play} interval={interval}>
            <p className="text-base sm:text-lg text-violet-200/90 max-w-2xl leading-relaxed">
              Intelligent insights. Smarter decisions. Better outcomes for your people.
            </p>
          </SequentialDrop>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-5">
          {aiCapabilityCards.map((card, i) => {
            const Icon = card.icon
            return (
              <SequentialDrop key={card.title} order={CARD_START + i} play={play} interval={interval}>
                <article className={`ai-capability-card group h-full ${card.ring}`}>
                  <div className={`ai-capability-icon ${card.iconBg} ${card.glow}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                  <p className="text-sm text-violet-200/75 leading-relaxed flex-1">{card.description}</p>
                  <div className={`ai-capability-bar ${card.bar}`} aria-hidden="true" />
                </article>
              </SequentialDrop>
            )
          })}
        </div>
      </div>
    </section>
  )
}
