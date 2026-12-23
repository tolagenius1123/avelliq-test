import Image, { type StaticImageData } from "next/image"

import { cn } from "@/lib/utils"

const OVERLAY_CLASS = {
  soft: "bg-linear-to-b from-black/0 from-55% to-black/55",
  strong: "bg-linear-to-b from-[rgba(102,102,102,0)] from-[43.9%] to-[rgba(0,0,0,0.67)] to-[81.7%]",
} as const

interface PhotoCardProps {
  image: StaticImageData
  alt: string
  title?: string
  /** Revealed on hover or keyboard focus of the parent `group`. */
  description?: string
  sizes: string
  overlay?: keyof typeof OVERLAY_CLASS
  priority?: boolean
  /** CSS object-position for the cropped image; defaults to centered. */
  objectPosition?: string
  className?: string
  titleClassName?: string
}

export function PhotoCard({
  image,
  alt,
  title,
  description,
  sizes,
  overlay,
  priority = false,
  objectPosition,
  className,
  titleClassName,
}: PhotoCardProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        className="object-cover"
        style={objectPosition ? { objectPosition } : undefined}
      />
      {overlay && (
        <div aria-hidden="true" className={cn("absolute inset-0", OVERLAY_CLASS[overlay])} />
      )}
      {description && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}
      {title && (
        <div
          className={cn(
            "absolute bottom-4 left-4 font-heading text-xl leading-[1.2] text-white",
            titleClassName
          )}
        >
          <p>{title}</p>
          {description && (
            <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100">
              <p className="overflow-hidden font-sans text-sm leading-5 font-normal text-white/90">
                <span className="block pt-3">{description}</span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
