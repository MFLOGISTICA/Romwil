import { Droplets, Wrench, Zap, Cpu, ShieldCheck, Search } from 'lucide-react'

const services = [
  {
    icon: Droplets,
    title: 'Lubricentro',
    description: 'Cambio de aceite, filtros y lubricación completa de tu vehículo con los mejores productos del mercado.',
  },
  {
    icon: Wrench,
    title: 'Mecánica General',
    description: 'Distribución, frenos, suspensión, embrague y todo tipo de reparaciones mecánicas con experiencia y precisión.',
  },
  {
    icon: Zap,
    title: 'Electricidad Automotriz',
    description: 'Diagnóstico y reparación del sistema eléctrico, alternadores, arranques y cableado automotriz.',
  },
  {
    icon: Cpu,
    title: 'Inyección Electrónica',
    description: 'Diagnóstico computarizado, limpieza de inyectores, sensores y gestión electrónica del motor.',
  },
  {
    icon: ShieldCheck,
    title: 'Mantenimiento Preventivo',
    description: 'Revisiones periódicas completas para mantener tu auto en óptimas condiciones y evitar fallas.',
  },
  {
    icon: Search,
    title: 'Diagnóstico y Reparación',
    description: 'Scanner profesional para detección de códigos de error y solución precisa de cualquier falla.',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">Lo que hacemos</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-black text-foreground uppercase mb-4 text-balance">
            Nuestros <span className="text-primary">Servicios</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl text-pretty">
            Brindamos soluciones integrales para tu vehículo en un solo lugar, con atención profesional
            y experiencia en distintas áreas del automotor.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="bg-card p-8 group hover:bg-secondary transition-colors duration-300"
              >
                <div className="mb-5">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="text-primary" size={24} />
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground uppercase tracking-wide mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 h-px w-8 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
