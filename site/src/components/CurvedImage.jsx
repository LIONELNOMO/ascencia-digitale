import { useEffect, useRef } from 'react'
import { cn } from '../lib/cn'
import { CURVE_PAD, registerCurve } from '../lib/curve'
import { ArtPhoto } from './Img'

// Photo qui s'incurve quand on fait défiler la page (sur téléphone comme sur ordinateur).
// L'<img> reste dans la page (chargement, référencement) ; le canvas la remplace à l'écran une fois prête.
// Sans WebGL ou si l'utilisateur réduit les animations, c'est une photo normale.
export default function CurvedImage({ name, mobile, sizes, priority, alt = '', radius = 0, className, imgClassName }) {
  const wrapper = useRef(null)
  const img = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    const el = img.current
    return registerCurve({
      wrapper: wrapper.current,
      img: el,
      canvas: canvas.current,
      radius,
      onReady: () => {
        el.style.opacity = '0'
        canvas.current.style.opacity = '1'
      },
    })
  }, [radius])

  return (
    <div ref={wrapper} className={cn('relative', className)}>
      <ArtPhoto
        name={name}
        mobile={mobile}
        sizes={sizes}
        priority={priority}
        alt={alt}
        imgRef={img}
        className="block size-full"
        imgClassName={cn('size-full object-cover', imgClassName)}
      />
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 w-full opacity-0"
        style={{ top: `${-CURVE_PAD * 100}%`, height: `${(1 + 2 * CURVE_PAD) * 100}%` }}
      />
    </div>
  )
}
