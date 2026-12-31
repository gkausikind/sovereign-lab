import React from "react";

const FACES = [
  { key: "front", label: "DATA & ANALYTICS"},
  { key: "right", label: "COMPLIANCE"},
  { key: "back", label: "RISK MANAGEMENT"},
  { key: "left", label: "ARTIFICIAL INTELLIGENCE"},
];

export default function PillarCube() {
  return (
    <div className="pillar-cube-wrap">
      <style>{`
        .pillar-cube-wrap {
          margin: 10px 0 30px;
          display: flex;
          justify-content: center;
        }
        .cube-scene {
          width: 180px;
          height: 180px;
          perspective: 900px;
          margin: 0 auto;
        }
        .cube {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          animation: cubeSpin 18s linear infinite;
        }
        .cube-scene:hover .cube {
          animation-play-state: paused;
        }
        @keyframes cubeSpin {
          from { transform: rotateY(0deg) rotateX(-6deg); }
          to { transform: rotateY(360deg) rotateX(-6deg); }
        }
        .cube-face {
          position: absolute;
          width: 180px;
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 12px 10px;
          border: 1px solid var(--brass);
          box-sizing: border-box;
          background: var(--navy);
          overflow: hidden; backface-visibility: hidden;
        }
        .cube-face::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(11,15,26,0.88) 0%, rgba(11,15,26,0.35) 55%, rgba(11,15,26,0.15) 100%);
        }
        .cube-face.right, .cube-face.left { background: var(--ink); }
        .cube-face.top, .cube-face.bottom {
          background: var(--ink);
          border-color: var(--brass);
        }
        .cube-face.top::before, .cube-face.bottom::before { content: none; }
        .face-label {
          position: relative;
          z-index: 1;
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: #fff;
          line-height: 1.4;
          text-shadow: 0 1px 3px rgba(0,0,0,0.6);
        }
        .cube-face.front  { transform: rotateY(0deg)   translateZ(90px); }
        .cube-face.back   { transform: rotateY(180deg) translateZ(90px); }
        .cube-face.right  { transform: rotateY(90deg)  translateZ(90px); }
        .cube-face.left   { transform: rotateY(-90deg) translateZ(90px); }
        .cube-face.top    { transform: rotateX(90deg)  translateZ(90px); }
        .cube-face.bottom { transform: rotateX(-90deg) translateZ(90px); }
        @media (prefers-reduced-motion: reduce) {
          .cube { animation: none; transform: rotateY(20deg) rotateX(-6deg); }
        }
      `}</style>
      <div className="cube-scene">
        <div className="cube">
          {FACES.map((f) => (
            <div
              className={`cube-face ${f.key}`}
              key={f.key}
             
            >
              <div className="face-label">{f.label}</div>
            </div>
          ))}
          <div className="cube-face top" />
          <div className="cube-face bottom" />
        </div>
      </div>
    </div>
  );
}

