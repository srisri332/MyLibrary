import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function IconBase({ size = 18, children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden='true'
      fill='none'
      height={size}
      stroke='currentColor'
      strokeLinecap='square'
      strokeLinejoin='miter'
      strokeWidth='1.8'
      viewBox='0 0 24 24'
      width={size}
      {...props}>
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx='11' cy='11' r='7' />
      <path d='m20 20-4-4' />
    </IconBase>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M12 5v14M5 12h14' />
    </IconBase>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M4 7h16M4 12h16M4 17h16' />
    </IconBase>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 0-4-4V4Z' />
      <path d='M5 16V4M9 20V8h10' />
    </IconBase>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='m4 11 8-7 8 7' />
      <path d='M6 10v10h12V10' />
    </IconBase>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M4 6h16M7 12h10M10 18h4' />
    </IconBase>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M12 8v-4M12 20v-4M8 12H4M20 12h-4' />
      <circle cx='12' cy='12' r='4' />
    </IconBase>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='m4 20 4-1 11-11-3-3L5 16l-1 4Z' />
      <path d='m14 6 3 3' />
    </IconBase>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M5 7h14M10 11v6M14 11v6M8 7l1-3h6l1 3M7 7l1 13h8l1-13' />
    </IconBase>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M12 16V4M7 9l5-5 5 5' />
      <path d='M5 18v2h14v-2' />
    </IconBase>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M12 4v10' />
      <path d='m7 19 5 5 5-5' />
      <path d='M5 20v2h14v-2' />
    </IconBase>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='m15 5-7 7 7 7' />
    </IconBase>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d='M9 5h10v10' />
      <path d='m19 5-12 12' />
      <path d='M5 9v10h10' />
    </IconBase>
  );
}
