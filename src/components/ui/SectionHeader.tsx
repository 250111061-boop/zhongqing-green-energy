interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  size?: 'sm' | 'md' | 'lg';
  headingId?: string;
  className?: string;
}

const titleSizes = {
  sm: 'text-2xl md:text-3xl',
  md: 'text-3xl md:text-4xl',
  lg: 'text-3xl md:text-5xl',
};

export const SectionHeader = ({
  title,
  subtitle,
  align = 'center',
  size = 'lg',
  headingId,
  className = '',
}: SectionHeaderProps) => {
  return (
    <div
      className={`
        mb-16
        ${align === 'center' ? 'text-center max-w-3xl mx-auto' : ''}
        ${className}
      `}
    >
      <h2
        id={headingId}
        className={`${titleSizes[size]} font-bold text-slate-900 tracking-tight mb-4`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-slate-600">
          {subtitle}
        </p>
      )}
      {/* 装饰线 */}
      {align === 'left' && (
        <div className="w-20 h-1 bg-blue-600 mt-6" aria-hidden="true" />
      )}
    </div>
  );
};

// 页面标题组件
interface PageTitleProps {
  title: string;
  subtitle?: string;
  background?: 'light' | 'dark' | 'gradient';
}

export const PageTitle = ({
  title,
  subtitle,
  background = 'light',
}: PageTitleProps) => {
  const bgStyles = {
    light: 'bg-slate-50',
    dark: 'bg-slate-900 text-white',
    gradient: 'bg-gradient-to-r from-blue-600 to-teal-500 text-white',
  };

  return (
    <div className={`py-20 ${bgStyles[background]}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className={`text-lg ${background === 'light' ? 'text-slate-600' : 'text-slate-200'} max-w-3xl mx-auto`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};