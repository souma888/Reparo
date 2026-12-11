import type { ReactNode } from "react";

export type IconName =
  | "camera"
  | "arrow"
  | "shield"
  | "spark"
  | "washer"
  | "fridge"
  | "fan"
  | "kettle"
  | "check"
  | "close"
  | "calendar"
  | "plus"
  | "menu"
  | "home"
  | "bookmark"
  | "book"
  | "tool"
  | "cloud"
  | "info"
  | "viewfinder"
  | "dishwasher"
  | "vacuum"
  | "air-purifier"
  | "water-purifier"
  | "mixer-grinder";

const paths: Record<IconName, ReactNode> = {
  camera: (
    <>
      <path d="M3 7h4l2-3h6l2 3h4v13H3V7Z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  arrow: (
    <>
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </>
  ),
  shield: (
    <>
      <path d="m12 3 8 3v6c0 5-8 9-8 9S4 17 4 12V6l8-3Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  spark: (
    <>
      <path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z" />
    </>
  ),
  washer: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M4 7h16m-12-3h1m3 0h1" />
      <circle cx="12" cy="14" r="5" />
      <path d="M8 15c3-3 5 3 8-1" />
    </>
  ),
  fridge: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M5 9h14M8 5v1m0 7v3" />
    </>
  ),
  fan: (
    <>
      <circle cx="12" cy="10" r="8" />
      <circle cx="12" cy="10" r="1.5" />
      <path d="M12 8.5c-7-8-8 4-1.5 2m3 0c8-5-4-10-1.5-2m0 3c-2 9 10 5 1.5-1M12 18v4m-5 0h10" />
    </>
  ),
  kettle: (
    <>
      <path d="M6 9h11l2 12H4L6 9Zm3-3h5m-3-3v3m6 5c7-3 7 7 1 6M5 10 2 8v6l3 2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="17" rx="2" />
      <path d="M7 2v6m10-6v6M3 11h18m-12 4h1m4 0h1m-6 4h1" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  home: (
    <>
      <path d="m3 11 9-8 9 8M5 9v12h14V9M9 21v-7h6v7" />
    </>
  ),
  bookmark: <path d="M6 3h12v19l-6-4-6 4V3Z" />,
  book: (
    <>
      <path d="M12 5c-4-3-8-2-10-1v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-2-1-6-2-10 1Zm0 0v16" />
    </>
  ),
  tool: (
    <path d="m14 6 4 4 4-4a7 7 0 0 1-9 9l-7 7-4-4 7-7a7 7 0 0 1 9-9l-4 4Z" />
  ),
  cloud: <path d="M7 18a5 5 0 1 1-1-10 6 6 0 0 1 12-1 5.5 5.5 0 0 1 0 11H7Z" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6m0-11v1" />
    </>
  ),
  viewfinder: (
    <>
      <path d="M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  dishwasher: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M4 7h16M7 4h2m7 0h1M8 12v5m4-5v5m4-5v5M7 19h10" />
    </>
  ),
  vacuum: (
    <>
      <path d="M6 20h13l-1-7H7l-1 7Zm3-7V5a3 3 0 0 1 6 0v3m0 0h5v10" />
      <circle cx="9" cy="21" r="1" />
      <circle cx="16" cy="21" r="1" />
    </>
  ),
  "air-purifier": (
    <>
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <path d="M8 7h8M8 11h8M8 14h8M8 17h8m-5-13h2" />
    </>
  ),
  "water-purifier": (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M5 10h14M9 6h6m-3 7v3m-3 3h6" />
      <path d="M15 15c3 3 0 5 0 5s-3-2 0-5Z" />
    </>
  ),
  "mixer-grinder": (
    <>
      <path d="M7 3h10l-1 10H8L7 3Zm-1 17 2-7h8l2 7H6Zm12-14h3v5h-4M6 3h12M10 17h4" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
};

export function Icon({
  name,
  size = 24,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
