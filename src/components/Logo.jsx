import React, { useId, useState } from "react";
import "./brand.css";

const LEAF = "M92 47.7C78 49 66 52 65.8 71C70 64 76 59.4 84 57C78 61 73 67 67 74.4C82 77 94 68.5 92 47.7Z";
const LETTERS = [
  "M24 5H11A7 7 0 0 0 4 12V23A7 7 0 0 0 11 30H18A7 7 0 0 0 25 23V18.5H16.5",
  "M36 30V19A5 5 0 0 1 41 14H45.5",
  "M54.5 14H60.5A5 5 0 0 1 65.5 19V30H57.5A4 4 0 0 1 57.5 22H65.5",
  "M76.5 30V19A5 5 0 0 1 81.5 14H97A5 5 0 0 1 102 19V30",
  "M89.25 14V30",
  "M113 30V15",
  "M123.5 14L136.5 30",
  "M136.5 14L123.5 30",
];

/** Drawn logo, the same as in the Android app. The leaf flies round the name on appearance and on tap. */
export default function Logo({ height, intro = false }) {
  const id = useId();
  const [flight, setFlight] = useState(0);
  const url = (name) => `url(#${id}${name})`;
  const bars = [
    ["M3.3 44.85a6.85 6.85 0 0 1 13.7 0V68.45a6.85 6.85 0 0 1 -13.7 0Z", "#12AE7D"],
    ["M24 29.45a6.85 6.85 0 0 1 13.7 0V68.45a6.85 6.85 0 0 1 -13.7 0Z", "#FFF"],
    ["M44.6 10.45a6.85 6.85 0 0 1 13.7 0V68.45a6.85 6.85 0 0 1 -13.7 0Z", url("bar")],
    ["M65.4 55.6V30.6a6.85 6.85 0 0 1 13.7 0V45C73 46.4 68.4 49.8 65.4 55.6Z", "#DADDDB"],
  ];
  return (
    <svg
      className={`gx-logo${intro ? " gx-intro" : ""}`} role="img" aria-label="Gramix"
      viewBox="0 0 156 44" height={height} width={(height * 156) / 44} onClick={() => setFlight((n) => n + 1)}
    >
      <defs>
        <linearGradient id={`${id}bar`} gradientUnits="userSpaceOnUse" x1="0" y1="3.6" x2="0" y2="75.3">
          <stop stopColor="#78DDB6" /><stop offset=".36" stopColor="#62D0A6" /><stop offset=".5" stopColor="#1FB887" /><stop offset="1" stopColor="#10AC7B" />
        </linearGradient>
        <linearGradient id={`${id}word`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="140" y2="25">
          <stop stopColor="#A5F0D3" /><stop offset=".28" stopColor="#3FDDAA" /><stop offset=".55" stopColor="#00CC94" /><stop offset="1" stopColor="#0A9C72" />
        </linearGradient>
        <mask id={`${id}scratch`} maskUnits="userSpaceOnUse" x="0" y="0" width="156" height="44">
          <path fill="#fff" d="M0 0h156v44H0z" />
          <g fill="none" stroke="#000" strokeLinecap="round" strokeOpacity=".75">
            <path transform="translate(-.8 6.2) scale(.4)" strokeWidth="1.7" d="M1 66L20 45M22 50L41 29M43 64L62 42M63 47L82 28M72 76L95 55" />
            <path transform="translate(47 11.5) scale(.76)" strokeWidth=".7" d="M4 33L30 8M56 32L80 9M100 33L128 9" />
          </g>
        </mask>
      </defs>
      <g mask={url("scratch")}>
        <g transform="translate(-.8 6.2) scale(.4)">
          {bars.map(([d, fill], i) => <path key={d} className="gx-bar" style={{ "--i": i }} d={d} fill={fill} />)}
        </g>
        <g transform="translate(47 11.5) scale(.76)">
          <g fill="none" stroke={url("word")} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round">
            {LETTERS.map((d, i) => <path key={d} className="gx-letter" style={{ "--i": i }} pathLength="1" d={d} />)}
          </g>
          <g className="gx-dot"><path transform="translate(108.5 -.5) scale(.34) translate(-65 -47)" fill="#62D0A6" d={LEAF} /></g>
        </g>
      </g>
      <g key={flight} className={flight ? "gx-again" : undefined}>
        <path className="gx-stem" transform="translate(47 34)" fill="none" stroke="#12AE7D" strokeWidth="1.6" strokeLinecap="round" d="M2 4C24 9.5 54 10.5 78 6.5" />
        <g className="gx-leaf"><path transform="translate(-.8 6.2) scale(.4)" fill="#12AE7D" d={LEAF} /></g>
      </g>
    </svg>
  );
}
