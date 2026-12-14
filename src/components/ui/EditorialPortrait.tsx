'use client';

import { useState } from 'react';
import Image from 'next/image';

export function EditorialPortrait({
  alt,
  sizes,
  aspectClassName,
  objectPositionClassName = 'object-[center_72%]',
  containerClassName = '',
}: {
  alt: string;
  sizes: string;
  aspectClassName: string;
  objectPositionClassName?: string;
  containerClassName?: string;
}) {
  const [vivid, setVivid] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-hairline bg-paper rounded-sharp group ${aspectClassName} ${containerClassName}`}
    >
      <button
        type="button"
        onClick={() => setVivid((prev) => !prev)}
        aria-pressed={vivid}
        aria-label={alt}
        className="relative block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-none"
      >
        <Image
          src="/media/Joao-Cortabitart.jpg"
          alt={alt}
          fill
          priority
          sizes={sizes}
          className={`object-cover ${objectPositionClassName} transition-[filter,transform] duration-500 ease-out ${
            vivid
              ? 'grayscale-0 saturate-100 scale-[1.025]'
              : 'grayscale-[45%] saturate-[0.76] contrast-[1.03] group-hover:grayscale-0 group-hover:saturate-100 group-hover:scale-[1.025]'
          }`}
        />
      </button>
    </div>
  );
}
