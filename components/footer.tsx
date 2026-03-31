import { Phone, MapPin, Clock } from 'lucide-react'

const branches = [
  { name: 'Villa Celina I', address: 'Unanue 1049', phones: ['1122872816'] },
  { name: 'Villa Celina II', address: 'Gral. Pintos 44', phones: ['1124591120', '1161188082'] },
  { name: 'Caballito', address: 'Av. Directorio 347', phones: ['1164422571'] },
]

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Sucursales', href: '#sucursales' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Opiniones', href: '#opiniones' },
]

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#inicio" className="inline-block mb-4">
              <span className="font-serif text-3xl font-black tracking-widest text-foreground uppercase">
                ROM<span className="text-primary">WIL</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 text-pretty">
              Servicio automotor integral con atención profesional. Lubricentro, mecánica, electricidad
              e inyección electrónica.
            </p>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-primary flex-shrink-0" />
              <span className="text-muted-foreground text-xs">
                Lun–Vie 8:30–18:00 · Sáb 9:00–16:00
              </span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-foreground text-xs font-semibold uppercase tracking-widest mb-5">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div className="lg:col-span-2">
            <h4 className="text-foreground text-xs font-semibold uppercase tracking-widest mb-5">
              Sucursales
            </h4>
            <div className="grid sm:grid-cols-3 gap-6">
              {branches.map((branch) => (
                <div key={branch.name}>
                  <div className="text-foreground text-sm font-semibold mb-2">{branch.name}</div>
                  <div className="flex items-start gap-2 mb-2">
                    <MapPin size={12} className="text-primary flex-shrink-0 mt-1" />
                    <span className="text-muted-foreground text-xs">{branch.address}</span>
                  </div>
                  {branch.phones.map((phone) => (
                    <div key={phone} className="flex items-center gap-2">
                      <Phone size={12} className="text-primary flex-shrink-0" />
                      <a
                        href={`tel:${phone}`}
                        className="text-muted-foreground text-xs hover:text-foreground transition-colors duration-200"
                      >
                        {phone}
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs">
            &copy; {new Date().getFullYear()} Romwil. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/people/romwil/100088718779927/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Romwil"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
              </svg>
            </a>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary" />
              <span className="text-muted-foreground text-xs uppercase tracking-widest">Buenos Aires, Argentina</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
