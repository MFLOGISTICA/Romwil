import Image from 'next/image'
import { CheckCircle } from 'lucide-react'

const highlights = [
  'Atención clara y personalizada',
  'Asesoramiento técnico honesto',
  'Trabajo responsable y prolijo',
  'Servicio integral en un solo lugar',
  'Clientes que vuelven por la confianza',
]

const whyUs = [
  { value: 'Integral', label: 'Servicio en un solo lugar' },
  { value: 'Profesional', label: 'Atención de primer nivel' },
  { value: '3', label: 'Sucursales disponibles' },
  { value: 'Claro', label: 'Asesoramiento sin tecnicismos' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto_caballito-bOl7wyXN16xftcpuUPl3gEFlxkkEJx.webp"
                  alt="Interior del lubricentro Romwil"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-3 pt-8">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-30%20at%2019.49.31-fHOGZMShG9SgrhKg9Ou2nPm3uPGqmy.jpeg"
                    alt="Bujías inspeccionadas por Romwil"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-03-30%20at%2019.49.32%20%281%29-7robNgR8FQWymU6SVuwSj7Abo2lJb0.jpeg"
                    alt="Cuerpo de aceleración revisado por Romwil"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Red accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary z-[-1]" />
          </div>

          {/* Text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-primary" />
              <span className="text-primary text-xs font-semibold uppercase tracking-widest">Quiénes somos</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-black text-foreground uppercase mb-6 text-balance leading-tight">
              Experiencia, Seriedad y Atención <span className="text-primary">Personalizada</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 text-pretty">
              En Romwil trabajamos con compromiso, responsabilidad y buena atención. Nuestro objetivo
              es resolver el problema de cada cliente con precisión, explicando cada trabajo y
              ofreciendo un servicio confiable.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="text-primary flex-shrink-0" size={18} />
                  <span className="text-foreground text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>

            {/* Why us grid */}
            <div className="grid grid-cols-2 gap-px bg-border">
              {whyUs.map((item) => (
                <div key={item.label} className="bg-card p-5">
                  <div className="font-serif text-2xl font-black text-primary mb-1">{item.value}</div>
                  <div className="text-muted-foreground text-xs uppercase tracking-wide">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
