import Image from 'next/image'
import { Phone, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/exterior_caballito-3dlqsoQPUMhgJdjnPjKSdSFoKiC7zv.webp"
          alt="Romwil Lubricentro y Mecánica"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-background/80" />
        {/* Red accent bar at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="max-w-3xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">
              3 Sucursales en Buenos Aires
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-black text-foreground leading-tight mb-6 text-balance uppercase">
            Servicio<br />
            <span className="text-primary">Automotor</span><br />
            Integral
          </h1>

          {/* Subtext */}
          <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-xl text-pretty">
            En Romwil ofrecemos lubricentro, mecánica general, electricidad e inyección electrónica
            con atención personalizada, asesoramiento claro y trabajo profesional.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <a
              href="tel:1164422571"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-semibold uppercase tracking-wide hover:bg-primary/90 transition-colors duration-200"
            >
              <Phone size={18} />
              Llamar ahora
            </a>
            <a
              href="#sucursales"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground border border-border px-8 py-4 font-semibold uppercase tracking-wide hover:bg-secondary/80 transition-colors duration-200"
            >
              <MapPin size={18} />
              Ver sucursales
            </a>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {[
              { value: '3', label: 'Sucursales' },
              { value: '+10', label: 'Años de experiencia' },
              { value: '4', label: 'Especialidades' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span className="font-serif text-4xl font-black text-primary">{stat.value}</span>
                <span className="text-muted-foreground text-sm uppercase tracking-wide">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
