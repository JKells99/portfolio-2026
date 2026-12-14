export default function CodingCat() {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className="coding-cat"
      aria-label="Animated cat sitting at a laptop"
      role="img"
    >
      <style>{`
        .cat-body { fill: #3a3a3a; }
        .cat-inner-ear { fill: #e8a0bf; }
        .cat-eye { fill: #ffffff; }
        .cat-pupil { fill: #2d2d2d; }
        .cat-nose { fill: #e8a0bf; }
        .cat-mouth { stroke: #2d2d2d; fill: none; stroke-width: 1.5; stroke-linecap: round; }
        .cat-whisker { stroke: #666; fill: none; stroke-width: 1; }
        .laptop-base { fill: #555; rx: 3; }
        .laptop-screen { fill: #1e1e2e; rx: 2; }
        .laptop-code { fill: #7dd3fc; }
        .laptop-code2 { fill: #a78bfa; }
        .laptop-code3 { fill: #4ade80; }
        .cat-paw { fill: #3a3a3a; }
        .cat-tail { fill: none; stroke: #3a3a3a; stroke-width: 8; stroke-linecap: round; }

        @keyframes blink {
          0%, 90%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.05); }
        }
        @keyframes tail-swish {
          0%, 100% { d: path("M 45 145 Q 20 130 15 110"); }
          50% { d: path("M 45 145 Q 10 140 5 125"); }
        }
        @keyframes typing {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        @keyframes cursor-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        .cat-eye-group {
          animation: blink 3.5s infinite;
          transform-origin: center;
        }
        .cat-tail {
          animation: tail-swish 2s ease-in-out infinite;
        }
        .cat-paw-left {
          animation: typing 0.4s ease-in-out infinite;
        }
        .cat-paw-right {
          animation: typing 0.4s ease-in-out 0.2s infinite;
        }
        .cursor-line {
          animation: cursor-blink 0.8s step-end infinite;
        }
        .cat-group {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>

      <g className="cat-group">
        {/* Tail */}
        <path className="cat-tail" d="M 45 145 Q 20 130 15 110" />

        {/* Body */}
        <ellipse className="cat-body" cx="100" cy="150" rx="45" ry="35" />

        {/* Head */}
        <circle className="cat-body" cx="100" cy="100" r="35" />

        {/* Left ear */}
        <polygon className="cat-body" points="72,72 60,45 82,65" />
        <polygon className="cat-inner-ear" points="74,70 65,52 80,66" />

        {/* Right ear */}
        <polygon className="cat-body" points="128,72 140,45 118,65" />
        <polygon className="cat-inner-ear" points="126,70 135,52 120,66" />

        {/* Eyes */}
        <g className="cat-eye-group">
          <ellipse className="cat-eye" cx="88" cy="98" rx="8" ry="9" />
          <ellipse className="cat-pupil" cx="88" cy="98" rx="4" ry="6" />
          <ellipse className="cat-eye" cx="112" cy="98" rx="8" ry="9" />
          <ellipse className="cat-pupil" cx="112" cy="98" rx="4" ry="6" />
          <circle fill="#fff" cx="90" cy="95" r="2" />
          <circle fill="#fff" cx="114" cy="95" r="2" />
        </g>

        {/* Nose */}
        <polygon className="cat-nose" points="100,107 97,111 103,111" />

        {/* Mouth */}
        <path className="cat-mouth" d="M 97,112 Q 100,116 100,114" />
        <path className="cat-mouth" d="M 103,112 Q 100,116 100,114" />

        {/* Whiskers */}
        <line className="cat-whisker" x1="75" y1="105" x2="55" y2="100" />
        <line className="cat-whisker" x1="75" y1="110" x2="53" y2="110" />
        <line className="cat-whisker" x1="125" y1="105" x2="145" y2="100" />
        <line className="cat-whisker" x1="125" y1="110" x2="147" y2="110" />

        {/* Laptop */}
        <rect className="laptop-base" x="65" y="155" width="70" height="6" rx="2" />
        <rect className="laptop-screen" x="70" y="130" width="60" height="28" rx="3" />

        {/* Code lines on screen */}
        <rect className="laptop-code" x="76" y="136" width="25" height="2.5" rx="1" />
        <rect className="laptop-code2" x="76" y="141" width="35" height="2.5" rx="1" />
        <rect className="laptop-code3" x="76" y="146" width="20" height="2.5" rx="1" />
        <rect className="laptop-code" x="76" y="151" width="30" height="2.5" rx="1" />
        <rect className="cursor-line" fill="#fff" x="106" y="151" width="1.5" height="2.5" />

        {/* Paws on keyboard */}
        <ellipse className="cat-paw cat-paw-left" cx="85" cy="153" rx="7" ry="5" />
        <ellipse className="cat-paw cat-paw-right" cx="115" cy="153" rx="7" ry="5" />
      </g>
    </svg>
  );
}
