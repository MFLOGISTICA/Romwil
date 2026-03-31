import Image from 'next/image'

const images = [
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/exterior_caballito-3dlqsoQPUMhgJdjnPjKSdSFoKiC7zv.webp',
    alt: 'Exterior Romwil Lubricentro de noche',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto_caballito2-Oc6yglRX8OY4lKeS1ggeDOeF1sdJ76.webp',
    alt: 'Autos en el interior de Romwil',
    span: '',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto_caballito-bOl7wyXN16xftcpuUPl3gEFlxkkEJx.webp',
    alt: 'Productos y repuestos en Romwil',
    span: '',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-30%20at%2019.49.31%20%282%29-4CMVSlhyScxZrKbqdGYyCzUM7ypakw.jpeg',
    alt: 'Culata de motor reparada por Romwil',
    span: '',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-30%20at%2019.49.32-cX84KYuABZ3c3mTdNyNUtS23DsEtTc.jpeg',
    alt: 'Alternador revisado en Romwil',
    span: '',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-30%20at%2019.49.32%20%281%29-7robNgR8FQWymU6SVuwSj7Abo2lJb0.jpeg',
    alt: 'Cuerpo de aceleración limpio por Romwil',
    span: '',
  },
  {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-30%20at%2019.49.31-fHOGZMShG9SgrhKg9Ou2nPm3uPGqmy.jpeg',
    alt: 'Bujías inspeccionadas por Romwil',
    span: '',
  },
]

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">Nuestros trabajos</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-black text-foreground uppercase mb-4 text-balance">
            <span className="text-primary">Galería</span>
          </h2>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 auto-rows-[200px] lg:auto-rows-[220px]">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300" />
              <div className="absolute inset-0 border border-transparent group-hover:border-primary/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
