import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// 按钮变体类型
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  to?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  showArrow?: boolean;
}

// 变体样式映射
const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-white text-blue-600 hover:bg-slate-100 shadow-lg',
  outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white',
  ghost: 'text-blue-600 hover:bg-blue-50',
};

// 尺寸样式映射
const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-6 py-2 text-sm font-medium',
  md: 'px-6 py-3 text-base font-medium',
  lg: 'px-8 py-4 text-lg font-medium',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  ariaLabel,
  showArrow = false,
}: ButtonProps) => {
  const baseStyles = 'rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 inline-flex items-center justify-center gap-2 group';
  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          size={size === 'lg' ? 20 : 16}
          className="group-hover:translate-x-1 transition-transform"
          aria-hidden="true"
        />
      )}
    </>
  );

  // 外部链接
  if (href) {
    return (
      <a
        href={href}
        className={combinedStyles}
        aria-label={ariaLabel}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  // 内部路由链接
  if (to) {
    return (
      <Link to={to} className={combinedStyles} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  // 普通按钮
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${combinedStyles} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
};