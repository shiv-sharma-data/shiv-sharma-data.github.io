import React from "react";

// Illustration: CNC machine streaming data to a live dashboard.
export default function ManufacturingImg({ theme }) {
  const violet = theme.accent || "#8B5CF6";
  const cyan = theme.accent2 || "#22D3EE";
  const pink = theme.accent3 || "#F472B6";
  const panel = theme.highlight || "#151C36";
  const line = theme.compImgHighlight || "#28315A";
  const text = theme.secondaryText || "#A7B1CF";
  return (
    <svg
      viewBox="0 0 560 440"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="CNC machine sending live data to a dashboard"
      style={{ width: "100%", height: "auto" }}
    >
      <defs>
        <linearGradient id="mf-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={violet} />
          <stop offset="100%" stopColor={cyan} />
        </linearGradient>
        <linearGradient id="mf-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cyan} stopOpacity="0.45" />
          <stop offset="100%" stopColor={cyan} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* floor */}
      <ellipse cx="280" cy="405" rx="250" ry="22" fill={line} opacity="0.6" />

      {/* CNC machine */}
      <rect
        x="40"
        y="190"
        width="190"
        height="200"
        rx="14"
        fill={panel}
        stroke={line}
        strokeWidth="3"
      />
      <rect
        x="58"
        y="210"
        width="120"
        height="110"
        rx="8"
        fill="#0B1226"
        stroke={violet}
        strokeWidth="2"
      />
      <rect x="110" y="222" width="16" height="44" rx="3" fill={text} />
      <path d="M113 266h10l-5 16z" fill={cyan} />
      <rect x="80" y="296" width="76" height="12" rx="3" fill={line} />
      <rect
        x="96"
        y="284"
        width="44"
        height="12"
        rx="2"
        fill={pink}
        opacity="0.85"
      />
      {/* control panel */}
      <rect
        x="188"
        y="210"
        width="30"
        height="110"
        rx="6"
        fill="#0B1226"
        stroke={line}
        strokeWidth="2"
      />
      <rect
        x="193"
        y="218"
        width="20"
        height="18"
        rx="2"
        fill={cyan}
        opacity="0.8"
      />
      <circle cx="203" cy="250" r="4" fill={violet} />
      <circle cx="203" cy="264" r="4" fill={pink} />
      <circle cx="203" cy="278" r="4" fill={cyan} />
      <rect
        x="58"
        y="336"
        width="160"
        height="40"
        rx="6"
        fill="#0B1226"
        stroke={line}
        strokeWidth="2"
      />
      <rect x="70" y="350" width="60" height="6" rx="3" fill={line} />
      <rect x="70" y="362" width="40" height="6" rx="3" fill={line} />
      {/* status light */}
      <rect x="128" y="168" width="14" height="22" rx="3" fill={line} />
      <circle cx="135" cy="162" r="9" fill={cyan}>
        <animate
          attributeName="opacity"
          values="1;0.35;1"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      {/* data stream */}
      <path
        d="M142 160 C 170 90, 230 80, 280 92"
        fill="none"
        stroke="url(#mf-grad)"
        strokeWidth="3"
        strokeDasharray="6 8"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="28"
          to="0"
          dur="1.2s"
          repeatCount="indefinite"
        />
      </path>

      {/* dashboard */}
      <rect
        x="280"
        y="40"
        width="250"
        height="200"
        rx="16"
        fill={panel}
        stroke="url(#mf-grad)"
        strokeWidth="2.5"
      />
      <circle cx="300" cy="60" r="4" fill={pink} />
      <circle cx="314" cy="60" r="4" fill={violet} />
      <circle cx="328" cy="60" r="4" fill={cyan} />
      <rect x="440" y="55" width="70" height="10" rx="5" fill={line} />
      {/* KPI tiles */}
      <rect x="296" y="78" width="66" height="44" rx="8" fill="#0B1226" />
      <rect
        x="306"
        y="88"
        width="30"
        height="5"
        rx="2"
        fill={text}
        opacity="0.6"
      />
      <rect x="306" y="100" width="44" height="12" rx="3" fill={cyan} />
      <rect x="372" y="78" width="66" height="44" rx="8" fill="#0B1226" />
      <rect
        x="382"
        y="88"
        width="30"
        height="5"
        rx="2"
        fill={text}
        opacity="0.6"
      />
      <rect x="382" y="100" width="36" height="12" rx="3" fill={violet} />
      <rect x="448" y="78" width="66" height="44" rx="8" fill="#0B1226" />
      <rect
        x="458"
        y="88"
        width="30"
        height="5"
        rx="2"
        fill={text}
        opacity="0.6"
      />
      <rect x="458" y="100" width="40" height="12" rx="3" fill={pink} />
      {/* trend chart */}
      <path
        d="M298 220 L330 196 L360 204 L392 170 L424 180 L456 150 L512 140 L512 222 L298 222 Z"
        fill="url(#mf-area)"
      />
      <polyline
        points="298,220 330,196 360,204 392,170 424,180 456,150 512,140"
        fill="none"
        stroke={cyan}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="456" cy="150" r="5" fill={cyan} />
      <line x1="296" y1="224" x2="514" y2="224" stroke={line} strokeWidth="2" />

      {/* OEE gauge */}
      <g transform="translate(410 330)">
        <circle r="62" fill={panel} stroke={line} strokeWidth="3" />
        <path
          d="M-44 18 A 47 47 0 1 1 44 18"
          fill="none"
          stroke={line}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M-44 18 A 47 47 0 0 1 33 -33"
          fill="none"
          stroke="url(#mf-grad)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="0"
          x2="26"
          y2="-24"
          stroke={pink}
          strokeWidth="4"
          strokeLinecap="round"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-8;6;-8"
            dur="3s"
            repeatCount="indefinite"
          />
        </line>
        <circle r="7" fill={pink} />
        <rect
          x="-22"
          y="26"
          width="44"
          height="10"
          rx="5"
          fill={cyan}
          opacity="0.85"
        />
      </g>

      {/* gear */}
      <g transform="translate(300 330)" fill={violet}>
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            dur="10s"
            repeatCount="indefinite"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect
              key={a}
              x="-6"
              y="-38"
              width="12"
              height="16"
              rx="2"
              transform={`rotate(${a})`}
            />
          ))}
          <circle r="26" />
          <circle r="10" fill={panel} />
        </g>
      </g>
    </svg>
  );
}
