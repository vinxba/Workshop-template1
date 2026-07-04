type Breadcrumb = {
  label: string;
  href?: string;
};

type PageBannerProps = {
  title: string;
  breadcrumbs?: Breadcrumb[];
};

export default function PageBanner({ title, breadcrumbs = [] }: PageBannerProps) {
  return (
    <section className="border-b border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-16 sm:px-6 lg:px-8">
        <nav className="text-sm text-slate-400">
          <span className="text-amber-400">Home</span>
          {breadcrumbs.length > 0 && (
            <>
              <span className="mx-2">/</span>
              <span>{breadcrumbs[0].label}</span>
            </>
          )}
        </nav>
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h1>
      </div>
    </section>
  );
}
