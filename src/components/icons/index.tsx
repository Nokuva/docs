import Image from "next/image";

export function NokuvaIcon({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src="/nakuva-icon.svg"
      alt="Nokuva"
      width={size}
      height={size}
      className={className}
      priority
    />
  );
}

export function NokuvaLogo({
  className,
  width = 120,
  height = 24,
}: {
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <Image
      src="/nakuva-white.svg"
      alt="Nokuva"
      width={width}
      height={height}
      className={className}
      priority
    />
  );
}

export function RocketIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.5 2C12.5 2 16.1 2.4 19 5.3C21.9 8.2 22.3 11.8 22.3 11.8L20.5 13.6C20.5 13.6 20.1 10.8 18 8.7C15.9 6.6 13.1 6.2 13.1 6.2L12.5 2Z"
        fill="currentColor"
      />
      <path d="M7.8 13.2L4.2 9.6L1.5 10.5L7 16L7.8 13.2Z" fill="currentColor" />
      <path
        d="M10.8 16.2L13.4 19.8L14.3 22.5L8.8 17L10.8 16.2Z"
        fill="currentColor"
      />
      <path
        d="M19.5 4.5C20.3 4.5 21 5.2 21 6C21 6.8 20.3 7.5 19.5 7.5C18.7 7.5 18 6.8 18 6C18 5.2 18.7 4.5 19.5 4.5Z"
        fill="currentColor"
      />
      <path
        d="M13 18.5L8.5 14C8.5 14 10.2 10.5 14 10.5C17.8 10.5 18.5 13 18.5 13L13 18.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PaletteIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C13.1 22 14 21.1 14 20V19.5C14 19.1 14.1 18.7 14.4 18.4C14.7 18.1 15 18 15.4 18H18C20.2 18 22 16.2 22 14V12C22 6.5 17.5 2 12 2Z"
        fill="currentColor"
      />
      <circle cx="6.5" cy="11.5" r="1.5" fill="#040405" />
      <circle cx="9.5" cy="7.5" r="1.5" fill="#040405" />
      <circle cx="14.5" cy="7.5" r="1.5" fill="#040405" />
      <circle cx="17.5" cy="11.5" r="1.5" fill="#040405" />
    </svg>
  );
}

export function GitBranchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="6"
        cy="6"
        r="3"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle
        cx="18"
        cy="18"
        r="3"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle
        cx="6"
        cy="18"
        r="3"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M6 9V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 6H12C14.2 6 16 7.8 16 10V15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ComponentIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="7"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <rect
        x="14"
        y="3"
        width="7"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <rect
        x="3"
        y="14"
        width="7"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <rect
        x="14"
        y="14"
        width="7"
        height="7"
        rx="1"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

export function CodeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 6L2 12L8 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 6L22 12L16 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 4L10 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2V2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12C2 16.42 4.865 20.17 8.839 21.49C9.339 21.58 9.521 21.27 9.521 21C9.521 20.77 9.511 19.97 9.511 19.13C7 19.61 6.35 18.53 6.15 17.97C6.037 17.68 5.55 16.8 5.125 16.57C4.775 16.4 4.275 15.92 5.113 15.91C5.9 15.9 6.463 16.63 6.65 16.94C7.55 18.45 8.988 18.03 9.563 17.76C9.65 17.11 9.913 16.67 10.2 16.42C7.975 16.17 5.65 15.31 5.65 11.53C5.65 10.53 6.037 9.7 6.675 9.06C6.575 8.81 6.225 7.79 6.775 6.42C6.775 6.42 7.613 6.15 9.525 7.44C10.325 7.22 11.175 7.11 12.025 7.11C12.875 7.11 13.725 7.22 14.525 7.44C16.437 6.14 17.275 6.42 17.275 6.42C17.825 7.79 17.475 8.81 17.375 9.06C18.013 9.7 18.4 10.52 18.4 11.53C18.4 15.32 16.063 16.17 13.838 16.42C14.2 16.73 14.513 17.32 14.513 18.23C14.513 19.56 14.5 20.63 14.5 21C14.5 21.27 14.688 21.59 15.188 21.49C19.138 20.16 22 16.41 22 12C22 6.477 17.523 2 12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 12H19M19 12L12 5M19 12L12 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
