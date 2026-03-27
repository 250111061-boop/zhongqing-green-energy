import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = ({
  children,
  className = '',
  hover = true,
  padding = 'md',
  onClick,
}: CardProps) => {
  return (
    <div
      className={`
        bg-white rounded-xl overflow-hidden shadow-sm
        ${hover ? 'hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1' : ''}
        ${paddingStyles[padding]}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

// 图片卡片组件（用于团队、案例等）
interface ImageCardProps {
  image: string;
  alt: string;
  title: string;
  subtitle?: string;
  aspectRatio?: '4/5' | '16/9' | '1/1';
}

const aspectStyles = {
  '4/5': 'aspect-[4/5]',
  '16/9': 'aspect-video',
  '1/1': 'aspect-square',
};

export const ImageCard = ({
  image,
  alt,
  title,
  subtitle,
  aspectRatio = '4/5',
}: ImageCardProps) => {
  return (
    <article className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus-within:ring-2 focus-within:ring-blue-500">
      <div className={`${aspectStyles[aspectRatio]} overflow-hidden`}>
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-1">{title}</h3>
        {subtitle && <p className="text-blue-600 font-medium text-sm">{subtitle}</p>}
      </div>
    </article>
  );
};