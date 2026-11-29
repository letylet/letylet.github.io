import { useEffect, useState } from 'react';
import { ScrollText } from 'lucide-react';

interface PortraitImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  frameless?: boolean;
}

export function PortraitImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-square',
  frameless = false,
}: PortraitImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} ${className} flex flex-col items-center justify-center ${
          frameless ? 'bg-transparent' : 'bg-[#EDE5D5] border border-[#D8CEBC]'
        } text-[#5A5247] p-4 text-center`}
        role="img"
        aria-label={alt}
      >
        <ScrollText className="w-8 h-8 mb-2 text-[#354A34] opacity-80" strokeWidth={1.5} />
        <span className="font-serif text-sm italic leading-snug max-w-[18ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${aspectClassName} ${className} transition-opacity duration-300 ${
        frameless
          ? 'object-contain bg-transparent [mask-image:linear-gradient(to_bottom,#000_86%,transparent_100%)]'
          : 'object-cover bg-[#F6F1E7]'
      }`}
    />
  );
}
