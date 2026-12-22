// Images responsives servies depuis /public/images (WebP, plusieurs largeurs).
export const IMAGES = {
  ville: { widths: [800, 1400], ratio: 1 },
  marche: { widths: [800, 1200, 2000], ratio: 16 / 9 },
  'marche-m': { widths: [900], ratio: 9 / 16 },
  boost: { widths: [700, 1200], ratio: 4 / 5 },
  solutions: { widths: [700, 1200], ratio: 4 / 5 },
  masterclass: { widths: [700, 1200], ratio: 4 / 5 },
  academie: { widths: [700, 1200], ratio: 4 / 5 },
  contact: { widths: [800, 1200, 2000], ratio: 16 / 9 },
  'contact-m': { widths: [900], ratio: 9 / 16 },
  equipe: { widths: [900, 1600], ratio: 16 / 9 },
}

export function imgSet(name) {
  const { widths } = IMAGES[name]
  return {
    src: `/images/${name}-${widths[widths.length - 1]}.webp`,
    srcSet: widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', '),
  }
}

// Photo plein cadre avec variante portrait sur mobile.
export function ArtPhoto({ name, mobile, alt = '', className, imgClassName, sizes = '100vw', priority = false, imgRef }) {
  const main = imgSet(name)
  return (
    <picture className={className}>
      {mobile && <source media="(max-width: 767px)" srcSet={imgSet(mobile).srcSet} sizes="100vw" />}
      <img
        ref={imgRef}
        src={main.src}
        srcSet={main.srcSet}
        sizes={sizes}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={imgClassName}
      />
    </picture>
  )
}
