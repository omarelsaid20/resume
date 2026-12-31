interface IconProps {
  className?: string;
}

function Stroke({ className = "size-5", d }: IconProps & { d: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const MenuIcon = (props: IconProps) => <Stroke {...props} d="M4 8h16M4 16h16" />;
export const CloseIcon = (props: IconProps) => <Stroke {...props} d="M6 6l12 12M18 6L6 18" />;
export const SunIcon = (props: IconProps) => (
  <Stroke {...props} d="M12 3v2m0 14v2M4.2 4.2l1.4 1.4m12.8 12.8l1.4 1.4M3 12h2m14 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
);
export const MoonIcon = (props: IconProps) => <Stroke {...props} d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z" />;
export const DownloadIcon = (props: IconProps) => <Stroke {...props} d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" />;
export const OutIcon = (props: IconProps) => <Stroke {...props} d="M7 17L17 7m0 0H9m8 0v8" />;
export const ServerIcon = (props: IconProps) => <Stroke {...props} d="M4 5h16v6H4zM4 13h16v6H4zM8 8h.01M8 16h.01" />;
export const BooksIcon = (props: IconProps) => <Stroke {...props} d="M4 4h4v16H4zM8 7h4v13H8zM13.5 7.5l3.8-1 3.4 12.6-3.8 1z" />;
export const SparkIcon = (props: IconProps) => <Stroke {...props} d="M12 3l2.1 6.9L21 12l-6.9 2.1L12 21l-2.1-6.9L3 12l6.9-2.1z" />;

export function PlayIcon({ className = "size-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 4.5v15l12.5-7.5z" />
    </svg>
  );
}

export function PauseIcon({ className = "size-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4.5h4v15H6zM14 4.5h4v15h-4z" />
    </svg>
  );
}
