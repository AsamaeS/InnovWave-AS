'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  containerClassName?: string;
  fallbackText?: string;
}

export function Logo({ className, containerClassName, fallbackText = 'I' }: LogoProps) {
  const [error, setError] = useState(false);

  return (
    <div className={cn(
      "relative flex items-center justify-center overflow-hidden transition-all",
      error ? "bg-primary text-primary-foreground font-bold" : "bg-transparent",
      containerClassName
    )}>
      {!error ? (
        <Image
          src="/logo.png"
          alt="InnovWave Logo"
          width={200}
          height={200}
          className={cn("w-full h-full object-contain", className)}
          onError={() => setError(true)}
          unoptimized
        />
      ) : (
        <span className="text-xl">{fallbackText}</span>
      )}
    </div>
  );
}
