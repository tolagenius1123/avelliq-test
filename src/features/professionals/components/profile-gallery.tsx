import Image from "next/image"

import { cn } from "@/lib/utils"

import type { ProfessionalGalleryImage } from "../types"

interface ProfileGalleryProps {
  images: ProfessionalGalleryImage[]
  className?: string
  itemClassName?: string
}

export function ProfileGallery({ images, className, itemClassName }: ProfileGalleryProps) {
  return (
    <ul aria-label="Photos" className={cn("grid grid-cols-3 gap-2 @md:gap-3.5", className)}>
      {images.map(({ image, alt }) => (
        <li
          key={alt}
          className={cn("relative aspect-[188/263] overflow-hidden rounded-[8px]", itemClassName)}
        >
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 640px) 188px, 33vw"
            placeholder="blur"
            className="object-cover"
          />
        </li>
      ))}
    </ul>
  )
}
