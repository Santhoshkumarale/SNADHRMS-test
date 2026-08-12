interface AIGlobeHeroProps {
  active?: boolean
}

export default function AIGlobeHero({ active = false }: AIGlobeHeroProps) {
  return (
    <div className={`ai-globe-stage ${active ? 'is-active' : ''}`}>
      <div className="ai-orbit ai-orbit-1" aria-hidden="true">
        <span className="ai-orbit-node ai-orbit-node-1" />
        <span className="ai-orbit-node ai-orbit-node-2" />
      </div>
      <div className="ai-orbit ai-orbit-2" aria-hidden="true">
        <span className="ai-orbit-node ai-orbit-node-3" />
      </div>
      <div className="ai-orbit ai-orbit-3" aria-hidden="true">
        <span className="ai-orbit-node ai-orbit-node-4" />
        <span className="ai-orbit-node ai-orbit-node-5" />
      </div>

      <div className="ai-globe-core">
        <div className="ai-globe-sphere" aria-hidden="true" />
        <h2 className="ai-globe-title">AI</h2>
      </div>
    </div>
  )
}
