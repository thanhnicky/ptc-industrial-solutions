import type { ReactNode } from "react";
export function PageHero({
  title,
  subtitle,
  children,
  image = "/images/nha-may/nha-may-tu-dien-ptc-cong-chinh.webp",
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  image?: string;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-steel border-b border-border/60">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        width={1920}
        height={600}
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-page py-14 sm:py-16 md:py-20 lg:py-24">
        <h1 className="max-w-3xl text-fluid-h2 font-bold text-steel-foreground sm:text-fluid-h2 md:text-fluid-h1 leading-[1.12] tracking-tight">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-2xl text-fluid-body leading-relaxed text-steel-foreground/85">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div> : null}
      </div>
    </header>
  );
}
