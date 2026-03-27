import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  as?: 'div' | 'section' | 'article';
}

const containerSizes = {
  sm: 'max-w-3xl',   // 768px
  md: 'max-w-4xl',   // 896px
  lg: 'max-w-5xl',   // 1024px
  xl: 'max-w-7xl',   // 1280px
};

export const Container = ({
  children,
  className = '',
  size = 'xl',
  as: Component = 'div',
}: ContainerProps) => {
  return (
    <Component className={`mx-auto px-4 sm:px-6 lg:px-8 ${containerSizes[size]} ${className}`}>
      {children}
    </Component>
  );
};

// 区块包装器
interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'white' | 'light' | 'dark' | 'primary';
  padding?: 'sm' | 'md' | 'lg';
  ariaLabelledby?: string;
}

const backgroundStyles = {
  white: 'bg-white',
  light: 'bg-slate-50',
  dark: 'bg-slate-900',
  primary: 'bg-blue-600',
};

const paddingStyles = {
  sm: 'py-12',
  md: 'py-20',
  lg: 'py-24',
};

export const Section = ({
  children,
  className = '',
  background = 'white',
  padding = 'lg',
  ariaLabelledby,
}: SectionProps) => {
  return (
    <section
      className={`${backgroundStyles[background]} ${paddingStyles[padding]} ${className}`}
      aria-labelledby={ariaLabelledby}
    >
      {children}
    </section>
  );
};