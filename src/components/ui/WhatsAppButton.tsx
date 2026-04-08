'use client';

import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WhatsAppButtonProps extends React.ButtonHTMLAttributes<HTMLAnchorElement> {
  productName?: string;
  productPrice?: number;
  productUrl?: string; // Optional, dynamically generated on client if not provided
  phoneNumber?: string; 
  className?: string;
  label?: string;
}

export function WhatsAppButton({
  productName,
  productPrice,
  productUrl,
  phoneNumber = '919893419301',
  className,
  label = 'Enquire on WhatsApp',
  ...props
}: WhatsAppButtonProps) {
  const getMessage = () => {
    let text = "Hi!";
    if (productName) {
      if (productPrice) {
        text = `Hi, I saw ${productName} (₹${productPrice.toLocaleString('en-IN')}) on your website. Is it available?`;
      } else {
        text = `Hi, I saw ${productName} on your website. Is it available?`;
      }
      
      // Optionally append URL
      const url = productUrl || (typeof window !== 'undefined' ? window.location.href : '');
      if (url) {
        text += `\n\nLink: ${url}`;
      }
    } else {
      text = "Hi, I have an enquiry about your products.";
    }
    return encodeURIComponent(text);
  };

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${getMessage()}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium text-white transition-all shadow-sm hover:shadow-md",
        "bg-[#25D366] hover:bg-[#20bd5a]",
        className
      )}
      {...props}
    >
      <MessageCircle className="w-5 h-5" />
      {label}
    </a>
  );
}
