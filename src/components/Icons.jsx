// Gramix line icon set (Gramix-SVG, Dec 2026). Colour comes from `currentColor`,
// so active/inactive states stay in CSS; tiny sizes pass a thicker strokeWidth.
function Svg({ size = 24, strokeWidth = 1.8, color = "currentColor", className, children }) {
  return (
    <svg
      className={className}
      width={size ?? undefined}
      height={size ?? undefined}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const Home = (p) => (
  <Svg {...p}><path d="M3 10.4Q3 9 4.2 8.1L10.6 3.3Q12 2.2 13.4 3.3L19.8 8.1Q21 9 21 10.4V19Q21 21 19 21H15V15Q15 14 14 14H10Q9 14 9 15V21H5Q3 21 3 19Z" /></Svg>
);
export const Stats = (p) => <Svg {...p}><path d="M5 19V12M12 19V4M19 19V8" /></Svg>;
export const Profile = (p) => (
  <Svg {...p}><circle cx="12" cy="8" r="3.55" /><path d="M4.8 20c.45-7.9 13.95-7.9 14.4 0" /></Svg>
);
export const Camera = (p) => (
  <Svg {...p}>
    <path d="M4.5 7H7L8.6 4.5H15.4L17 7H19.5Q22 7 22 9.5V18Q22 20.5 19.5 20.5H4.5Q2 20.5 2 18V9.5Q2 7 4.5 7Z" />
    <circle cx="12" cy="13" r="3.8" />
  </Svg>
);
export const Back = (p) => <Svg {...p}><path d="M20 12H4m7-7-7 7 7 7" /></Svg>;
export const ChevronLeft = (p) => <Svg {...p}><path d="M15 6l-6 6 6 6" /></Svg>;
export const ChevronRight = (p) => <Svg {...p}><path d="M9 6l6 6-6 6" /></Svg>;
export const ChevronDown = (p) => <Svg {...p}><path d="M6 9l6 6 6-6" /></Svg>;
export const Plus = (p) => <Svg {...p}><path d="M5 12h14M12 5v14" /></Svg>;
export const Check = (p) => <Svg {...p}><path d="M4 12l5 5L20 6" /></Svg>;
