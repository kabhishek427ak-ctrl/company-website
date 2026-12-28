import type { ReactNode } from "react";

export type IconName =
  | "arrow-left"
  | "arrow-right"
  | "chart"
  | "handshake"
  | "laptop"
  | "menu"
  | "moon"
  | "palette"
  | "rocket"
  | "sparkles"
  | "sun"
  | "target"
  | "user"
  | "users"
  | "x";

type IconProps = {
  name: IconName;
  className?: string;
  size?: number;
  label?: string;
};

const iconPaths: Record<IconName, ReactNode> = {
  "arrow-left": <path d="M19 12H5m6 6-6-6 6-6" />,
  "arrow-right": <path d="M5 12h14m-6-6 6 6-6 6" />,
  chart: (
    <>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="m7 15 3-4 3 2 4-6" />
    </>
  ),
  handshake: (
    <>
      <path d="m8 12 2.5 2.5a2.12 2.12 0 0 0 3 0L17 11" />
      <path d="m3 9 4-4 5 5-4 4z" />
      <path d="m21 9-4-4-5 5 4 4z" />
      <path d="m7 14-2 2" />
      <path d="m17 14 2 2" />
    </>
  ),
  laptop: (
    <>
      <rect x="5" y="5" width="14" height="10" rx="1" />
      <path d="M3 19h18" />
      <path d="M8 19v-2h8v2" />
    </>
  ),
  menu: (
    <>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </>
  ),
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />,
  palette: (
    <>
      <path d="M12 3a9 9 0 0 0 0 18h1.5a1.5 1.5 0 0 0 0-3H12a1.5 1.5 0 0 1 0-3h3a6 6 0 0 0 0-12Z" />
      <circle cx="7.5" cy="10" r=".75" />
      <circle cx="10" cy="7.5" r=".75" />
      <circle cx="13.5" cy="7.5" r=".75" />
    </>
  ),
  rocket: (
    <>
      <path d="M14.5 4.5C17 2 20 3 20 3s1 3-1.5 5.5L13 14l-4-4z" />
      <path d="m9 10-3 .5L4 12l4 1 1-3Z" />
      <path d="m13 14-.5 3L11 20l-1-4 3-2Z" />
      <circle cx="15.5" cy="7.5" r="1" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3-1.5 5.5L5 10l5.5 1.5L12 17l1.5-5.5L19 10l-5.5-1.5Z" />
      <path d="m19 16-.5 2.5L16 19l2.5.5L19 22l.5-2.5L22 19l-2.5-.5Z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  x: (
    <>
      <path d="M6 6l12 12" />
      <path d="m18 6-12 12" />
    </>
  ),
};

export default function Icon({ name, className, size = 20, label }: IconProps) {
  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={className}
      fill="none"
      height={size}
      role={label ? "img" : undefined}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={size}
    >
      {iconPaths[name]}
    </svg>
  );
}
