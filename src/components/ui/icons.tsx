type IconProps = React.ComponentProps<"svg">;

const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.15h1.7L7.4 4.75H5.58l11.09 14.4Z" />
    </svg>
  );
}

export function DribbbleIcon(props: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M5 5.5c4 1 9.5 3.5 12 11.5M2.7 11c4.8 0 10-.5 14.5-3M8.5 21c1-5 3.5-8.5 6-10.5" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.4 7.5V18h2.4v-7.5H6.4Zm1.2-3.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm3 3.7V18H13v-4c0-1 .5-1.7 1.4-1.7.9 0 1.3.6 1.3 1.7v4h2.4v-4.6c0-2-1-3.1-2.7-3.1-1 0-1.8.5-2.1 1.1V10.5h-2.7Z" />
    </svg>
  );
}

export function Spinner(props: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" {...props}>
      <path d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M19.1 4.9l-3.5 3.5M8.4 15.6l-3.5 3.5" />
    </svg>
  );
}
