import React from "react";

const FACES = [
  { key: "front", label: "DATA & ANALYTICS", image: `/images/cube-data.jpg` },
  { key: "right", label: "COMPLIANCE", image: `/images/cube-compliance.jpg` },
  { key: "back", label: "RISK MANAGEMENT", image: `/images/cube-risk.jpg` },
  { key: "left", label: "ARTIFICIAL INTELLIGENCE", image: `/images/cube-ai.jpg` },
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
          width: 148px;
          height: 148px;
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
          width: 148px;
          height: 148px;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          text-align: center;
          padding: 12px 10px;
          border: 1px solid var(--accent);
          box-sizing: border-box;
          background-size: cover;
          background-position: center;
          overflow: hidden;
        }
        .cube-face::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(11,15,26,0.88) 0%, rgba(11,15,26,0.35) 55%, rgba(11,15,26,0.15) 100%);
        }
        .cube-face.top, .cube-face.bottom {
          background: var(--panel-alt);
          border-color: var(--line);
        }
        .cube-face.top::before, .cube-face.bottom::before { content: none; }
        .face-label {
          position: relative;
          z-index: 1;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: #fff;
          line-height: 1.4;
          text-shadow: 0 1px 3px rgba(0,0,0,0.6);
        }
        .cube-face.front  { transform: rotateY(0deg)   translateZ(74px); }
        .cube-face.back   { transform: rotateY(180deg) translateZ(74px); }
        .cube-face.right  { transform: rotateY(90deg)  translateZ(74px); }
        .cube-face.left   { transform: rotateY(-90deg) translateZ(74px); }
        .cube-face.top    { transform: rotateX(90deg)  translateZ(74px); }
        .cube-face.bottom { transform: rotateX(-90deg) translateZ(74px); }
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
              style={{ backgroundImage: `url(${f.image})` }}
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

