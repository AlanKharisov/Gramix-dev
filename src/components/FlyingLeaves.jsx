import React from "react";
import "./brand.css";

// Position %, size px, opacity, seconds, delay, turn, sway px.
const LEAVES = [
  [1, 20, 0.16, 29, -19, 37, -25],
  [49, 26, 0.22, 26, -6, 44, 27],
  [84, 15, 0.11, 33, -14, 289, -21],
  [30, 27, 0.23, 25, -2, 299, 15],
  [67, 34, 0.30, 20, -17, 148, 18],
  [13, 25, 0.21, 26, -15, 349, -17],
  [55, 26, 0.22, 26, -10, 280, -32],
  [93, 15, 0.11, 33, -23, 218, 28],
  [37, 26, 0.22, 26, -8, 92, -16],
  [79, 25, 0.21, 26, -23, 229, 33],
  [18, 34, 0.30, 20, -8, 175, -29],
  [66, 22, 0.18, 28, -2, 285, 24],
];

/** Leaves of the logo slowly rising behind the sign-in screens. */
export default function FlyingLeaves() {
  return (
    <div className="gx-leaves" aria-hidden="true">
      {LEAVES.map(([x, size, opacity, time, delay, turn, sway]) => (
        <svg
          key={x} viewBox="65 47 28 29" width={size}
          style={{ left: `${x}%`, opacity, animationDuration: `${time}s`, animationDelay: `${delay}s`, "--r": `${turn}deg`, "--s": `${sway}px` }}
        >
          <path fill="#49D3A1" d="M92 47.7C78 49 66 52 65.8 71C70 64 76 59.4 84 57C78 61 73 67 67 74.4C82 77 94 68.5 92 47.7Z" />
        </svg>
      ))}
    </div>
  );
}
