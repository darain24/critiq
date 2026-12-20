import React from 'react';

export function GitHubIcon({
  size = 18,
  color = 'currentColor',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function VSCodeIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M17.482 2.016a1.144 1.144 0 00-.73.238l-9.98 8.169-4.225-3.232a.762.762 0 00-1.054.14L.226 8.928a.763.763 0 00.141 1.055l3.528 2.7-3.528 2.7a.764.764 0 00-.14 1.056l1.267 1.596c.264.334.73.395 1.054.141l4.225-3.232 9.98 8.169c.22.18.5.275.787.266.305-.008.59-.13.805-.345l5.244-4.887a1.145 1.145 0 00.384-.843V3.689c0-.343-.153-.667-.417-.88a1.14 1.14 0 00-.833-.213l-.2-.58.2.58zm-1.04 4.545l3.228 2.472v5.934l-3.228 2.472V6.561zm-7.662 6.082l5.807 4.752v-2.063l-3.287-2.689-2.52 0zm0-1.286l2.52 0 3.287-2.69v-2.062l-5.807 4.752z"
        fill="#007ACC"
      />
      <path
        d="M23.155 3.689a1.145 1.145 0 00-.417-.88 1.14 1.14 0 00-.833-.213l-5.463 4.214v10.378l5.463 4.215c.215.166.495.232.766.184a1.145 1.145 0 00.484-.404V3.689z"
        fill="#1F9CF0"
      />
      <path d="M19.67 6.561L16.442 8.79v6.42l3.228 2.23V6.56z" fill="#007ACC" />
    </svg>
  );
}

export function NpmIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M0 0h24v24H0z" fill="#CB3837" />
      <path d="M3.75 3.75h16.5v16.5H12V7.5H8.25v12.75H3.75V3.75z" fill="#FFFFFF" />
    </svg>
  );
}

export function ClaudeIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="6" fill="#D97706" fillOpacity="0.16" />
      <path
        d="M12 4.5l1.6 4.9h5.1l-4.1 3 1.6 4.9-4.2-3.1-4.2 3.1 1.6-4.9-4.1-3h5.1L12 4.5z"
        fill="#D97706"
      />
      <circle cx="12" cy="12" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

export function GroqIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#F55036" />
      <path
        d="M12 5.5a6.5 6.5 0 104.6 11.1l-1.8-1.8a4 4 0 11-2.8-6.8 4 4 0 012.8 1.2l1.8-1.8A6.47 6.47 0 0012 5.5zm1.5 6.5H19v2h-5.5v-2z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function CerebrasIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#6366F1" />
      <path
        d="M6 12a6 6 0 1110.24 4.24l-2.12-2.12A3 3 0 109 12a3 3 0 004.24 2.12l2.12 2.12A6 6 0 016 12z"
        fill="#FFFFFF"
      />
      <circle cx="15.5" cy="8.5" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

export function GeminiIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <defs>
        <linearGradient id="gemini-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1BA1E3" />
          <stop offset="50%" stopColor="#5B76F7" />
          <stop offset="100%" stopColor="#9B51E0" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12 7.523 7.523 12 2 12c5.523 0 10 4.477 10 10 0-5.523 4.477-10 10-10-5.523 0-10-4.477-10-10z"
        fill="url(#gemini-gradient)"
      />
    </svg>
  );
}

export function KeyIcon({
  size = 18,
  color = 'currentColor',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 2l-2 2m-1.5 1.5L14 9M3 15a6 6 0 1012 0 6 6 0 00-12 0zm10 0a4 4 0 11-8 0 4 4 0 018 0z" />
      <circle cx="9" cy="15" r="2" fill={color} />
      <path d="M15 9l2 2 3-3-2-2-3 3z" />
    </svg>
  );
}

export function LightningIcon({
  size = 16,
  color = 'currentColor',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

export function TwitterIcon({
  size = 16,
  color = 'currentColor',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function LinkedInIcon({
  size = 16,
  color = 'currentColor',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function MailIcon({
  size = 16,
  color = 'currentColor',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
