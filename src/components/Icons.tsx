import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

function iconStyle(props: IconProps) {
  return { flexShrink: 0, ...props.style };
}

export function ArrowUpRight({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <path d="M5 15L15 5M7 5h8v8" />
    </svg>
  );
}

export function ArrowRight({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

export function ArrowLeft({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <path d="M17 10H4M9 5l-5 5 5 5" />
    </svg>
  );
}

export function CloseIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <path d="M4 4l12 12M16 4L4 16" />
    </svg>
  );
}

export function EmailIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <rect x="2.5" y="5" width="19" height="14" rx="1" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M9 8.8c-.2-.5-.4-.5-.7-.5h-.5c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.2 3.4 5.4 4.7.8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.4-.3-.8-.5l-2.1-1c-.4-.2-.7-.2-1 .2l-.4.5c-.2.2-.4.3-.7.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.4.3-.7.1-.2.1-.4 0-.6l-.9-2.2Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10.5V17M8 7.5v.01M12 17v-3.5a2 2 0 0 1 4 0V17" />
    </svg>
  );
}

export function ExternalIcon({ size = 13, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...base} {...props} style={iconStyle(props)}>
      <path d="M6 3h7v7M13 3L4 12" />
    </svg>
  );
}
