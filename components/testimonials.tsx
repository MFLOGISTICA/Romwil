import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Gabriel Gonzalías',
    text: 'Profesionales de verdad. Me hicieron distribución, bomba de agua, bujías y otros trabajos complicados con mucha prolijidad.',
    initials: 'GG',
  },
  {
    name: 'Peter',
    text: 'Encontré repuestos originales a mejor precio que en el concesionario. Muy conforme con la atención.',
    initials: 'PE',
  },
  {
    name: 'Javiel Fernández',
    text: 'Excelente servicio y muy buena atención. En media hora el auto salió como nuevo.',
    initials: 'JF',
  },
  {
    name: 'Miguel Ernesto Dorta',
    text: 'Me explicaron todo con claridad y resolvieron una reparación mecánica con mucha profesionalidad.',
    initials: 'MD',
  },
  {
    name: 'Prim Dafnis',
    text: 'El dueño es muy amable y servicial. Un lugar al que volvería siempre.',
    initials: 'PD',
  },
  {
    name: 'César Hernández',
    text: 'Confianza y buen precio. Muy buena experiencia con el equipo de Romwil.',
    initials: 'CH',
  },
  {
    name: 'Ariel Cosenza',
    text: 'Excelente lubricentro. Te explican todo y son rapidísimos. Lo recomiendo sin dudar.',
    initials: 'AC',
  },
  {
    name: 'Isidro Fereira',
    text: 'Muy lindo taller, buena atención y excelente trato. Se nota la experiencia en cada trabajo.',
    initials: 'IF',
  },
]

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="text-primary fill-primary" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="opiniones" className="py-24 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">Lo que dicen nuestros clientes</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-black text-foreground uppercase mb-4 text-balance">
            Opiniones <span className="text-primary">Reales</span>
          </h2>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-4">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="break-inside-avoid bg-card border border-border p-6 mb-4 hover:border-primary/40 transition-colors duration-300"
            >
              <StarRating />
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 text-pretty">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground text-xs font-bold">{t.initials}</span>
                </div>
                <span className="text-foreground text-sm font-semibold">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
