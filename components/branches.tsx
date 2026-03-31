import { MapPin, Phone, Clock } from 'lucide-react'

const branches = [
  {
    name: 'Villa Celina I',
    address: 'Unanue 1049, Villa Celina',
    phones: ['1122872816'],
    mapUrl: 'https://maps.google.com/?q=Unanue+1049,+Villa+Celina,+Buenos+Aires',
    number: '01',
  },
  {
    name: 'Villa Celina II',
    address: 'Gral. Pintos 44, Villa Celina',
    phones: ['1124591120', '1161188082'],
    mapUrl: 'https://maps.google.com/?q=Gral.+Pintos+44,+Villa+Celina,+Buenos+Aires',
    number: '02',
  },
  {
    name: 'Caballito',
    address: 'Av. Directorio 347, Caballito',
    phones: ['1164422571'],
    mapUrl: 'https://maps.google.com/?q=Av.+Directorio+347,+Caballito,+Buenos+Aires',
    number: '03',
  },
]

const schedule = [
  { day: 'Lunes a Viernes', hours: '8:30 — 18:00' },
  { day: 'Sábado', hours: '9:00 — 16:00' },
  { day: 'Domingo', hours: 'Cerrado' },
]

export default function Branches() {
  return (
    <section id="sucursales" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-xs font-semibold uppercase tracking-widest">Dónde encontrarnos</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-black text-foreground uppercase mb-4 text-balance">
            Nuestras <span className="text-primary">Sucursales</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-px bg-border mb-16">
          {branches.map((branch) => (
            <div key={branch.name} className="bg-card p-8 group hover:bg-secondary transition-colors duration-300 relative overflow-hidden">
              {/* Branch number watermark */}
              <span className="absolute top-4 right-6 font-serif text-7xl font-black text-border/40 select-none">
                {branch.number}
              </span>

              <div className="relative z-10">
                <h3 className="font-serif text-2xl font-black text-foreground uppercase tracking-wide mb-6">
                  {branch.name}
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-primary flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-muted-foreground text-sm leading-relaxed">{branch.address}</span>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="text-primary flex-shrink-0 mt-0.5" size={18} />
                    <div className="flex flex-col gap-1">
                      {branch.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone}`}
                          className="text-foreground text-sm font-medium hover:text-primary transition-colors duration-200"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-8 text-primary text-sm font-semibold uppercase tracking-wide border-b border-primary/40 hover:border-primary pb-0.5 transition-colors duration-200"
                >
                  Ver en el mapa
                  <MapPin size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Schedule */}
        <div className="bg-card border border-border p-8">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="text-primary" size={20} />
            <h3 className="font-serif text-xl font-bold text-foreground uppercase tracking-wide">
              Horario de Atención
            </h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-px bg-border">
            {schedule.map((item) => (
              <div key={item.day} className="bg-secondary p-5">
                <div className="text-muted-foreground text-xs uppercase tracking-widest mb-2">{item.day}</div>
                <div className={`font-serif text-xl font-bold ${item.hours === 'Cerrado' ? 'text-muted-foreground' : 'text-foreground'}`}>
                  {item.hours}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
