export default function SimplePageLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-surface-950">
      {/* Header */}
      <div className="bg-luxury-900 dark:bg-surface-900 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">{title}</h1>
          {subtitle && <p className="text-lg text-luxury-400 max-w-2xl mx-auto">{subtitle}</p>}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-white dark:bg-surface-900 rounded-2xl border border-luxury-200 dark:border-white/5 p-8 md:p-12 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
