import { Phone, MapPin } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 bg-secondary border-y border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Accent bar */}
        <div className="w-16 h-1 bg-primary mx-auto mb-8" />

        {/* Headline */}
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-foreground uppercase mb-6 text-balance leading-tight">
          Tu Auto en Manos de <span className="text-primary">Profesionales</span>
        </h2>

        {/* Subtext */}
        <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-2xl mx-auto text-pretty">
          Contactanos o acercate a la sucursal más cercana para recibir atención personalizada y
          asesoramiento profesional sobre tu vehículo.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:1164422571"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-semibold uppercase tracking-wide hover:bg-primary/90 transition-colors duration-200 w-full sm:w-auto"
          >
            <Phone size={18} />
            Llamar ahora
          </a>
          <a
            href="#sucursales"
            className="inline-flex items-center justify-center gap-2 bg-card text-foreground border border-border px-8 py-4 font-semibold uppercase tracking-wide hover:bg-background transition-colors duration-200 w-full sm:w-auto"
          >
            <MapPin size={18} />
            Ver sucursales
          </a>
        </div>
      </div>
    </section>
  )
}
