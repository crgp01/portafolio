import type { ComponentProps } from 'react'

declare const __IMAGE_MANIFEST__: Record<string, {
  width: number
  height: number
  srcSet: string
}>

type Props = ComponentProps<'img'> & {
  src: string
  alt: string
  sizes: string
}

export default function ResponsiveImage({ src, alt, sizes, ...props }: Props) {
  const image = __IMAGE_MANIFEST__[src]
  return (
    <img
      loading="lazy"
      decoding="async"
      {...props}
      width={image?.width}
      height={image?.height}
      sizes={sizes}
      srcSet={image?.srcSet}
      src={src}
      alt={alt}
    />
  )
}
