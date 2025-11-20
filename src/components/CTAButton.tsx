import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/constants';

interface CTAButtonProps {
  variant: 'primary' | 'secondary' | 'whatsapp' | 'phone';
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function CTAButton({ variant, children, href, onClick, className = '' }: CTAButtonProps) {
  const baseClasses = 'font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2';

  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    whatsapp: 'bg-green-500 hover:bg-green-600 text-white',
    phone: 'bg-blue-500 hover:bg-blue-600 text-white',
  };

  if (variant === 'whatsapp') {
    return (
      <a
        href={SITE_CONFIG.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} ${variants[variant]} ${className}`}
      >
        <MessageCircle size={20} />
        {children}
      </a>
    );
  }

  if (variant === 'phone') {
    return (
      <a
        href={`tel:${SITE_CONFIG.phone}`}
        className={`${baseClasses} ${variants[variant]} ${className}`}
      >
        <Phone size={20} />
        {children}
      </a>
    );
  }

  if (href?.startsWith('/')) {
    return (
      <Link to={href} className={`${baseClasses} ${variants[variant]} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
