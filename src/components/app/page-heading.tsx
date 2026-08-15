import type { ReactNode } from "react";

type PageHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: PageHeadingProps) {
  return (
    <div className='mb-6 flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-end md:justify-between'>
      <div className='min-w-0'>
        {eyebrow ? (
          <p className='pixel-regular text-xs text-accent'>{eyebrow}</p>
        ) : null}
        <h1 className='pixel mt-2 max-w-4xl text-4xl leading-none text-accent sm:text-6xl'>
          {title}
        </h1>
        {description ? (
          <p className='mt-4 max-w-2xl text-sm leading-6 text-muted'>
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className='flex w-full flex-wrap items-center gap-2 md:w-auto md:shrink-0 md:justify-end'>
          {action}
        </div>
      ) : null}
    </div>
  );
}
