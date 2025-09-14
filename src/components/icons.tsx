import type { SVGProps } from "react";

export function EarCharmLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46" />
      <path d="M6 8.5c0-.75.13-1.47.36-2.14" />
      <path d="M8.8 3.15A6.5 6.5 0 0 1 20.35 9.9c.25.12.5.26.75.4" />
      <path d="M14 8.5a2.5 2.5 0 0 0-5 0v3a2.5 2.5 0 0 0 5 0" />
      <path d="M10 21a2 2 0 0 0 2-2v-2" />
      <path d="m14 14-.82-1.23" />
    </svg>
  );
}
