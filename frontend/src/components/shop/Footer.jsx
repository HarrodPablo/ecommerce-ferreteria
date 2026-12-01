import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, Truck } from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';
import { generateWhatsAppLink } from '../../utils/whatsapp';

const Footer = () => {
  const waLink = generateWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappDefaultMessage
  );

  return (
    <footer className="bg-petrol text-slate-200 border-t-[3px] border-terracotta mt-auto">
      <div className="max-w-[1360px] mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 bg-terracotta rounded-[2px] flex items-center justify-center font-heading font-extrabold text-white text-lg">
                S&amp;F
              </div>
              <div className="leading-none">
                <span className="block font-heading font-extrabold text-xl uppercase tracking-wider text-white">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.14em] text-slate-300 mt-0.5">
                  Distribuidora Mayorista de Ferretería y Sanitarios
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
              Catálogo digital mayorista de accesorios y caños de polipropileno para ferreterías, corralones y plomeros. Cotización ágil por código SKU.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-slate-200 bg-petrol-dark border border-white/15 px-3 py-1.5 rounded-[2px]">
              <Truck className="w-4 h-4 text-terracotta-light shrink-0" />
              <span>{SITE_CONFIG.coverage}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-3">
              Catálogo y Empresa
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/catalogo" className="text-slate-300 hover:text-white transition-colors">
                  Catálogo Completo
                </Link>
              </li>
              <li>
                <Link
                  to="/catalogo?categoria=Accesorios%20de%20Polipropileno"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Accesorios de Polipropileno
                </Link>
              </li>
              <li>
                <Link
                  to="/catalogo?categoria=Ca%C3%B1os%20de%20Polipropileno"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Caños de Polipropileno
                </Link>
              </li>
              <li>
                <Link to="/marcas" className="text-slate-300 hover:text-white transition-colors">
                  Marcas (GP · Baires)
                </Link>
              </li>
              <li>
                <Link to="/empresa" className="text-slate-300 hover:text-white transition-colors">
                  Quiénes Somos
                </Link>
              </li>
              <li>
                <Link
                  to="/quiero-ser-cliente"
                  className="text-terracotta-light hover:text-white font-semibold transition-colors"
                >
                  Quiero ser cliente
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading font-bold text-white text-base uppercase tracking-wider mb-3">
              Atención Mayorista
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-terracotta-light shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-terracotta-light shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.schedule}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-terracotta-light shrink-0 mt-0.5" />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-mono text-xs pt-0.5"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-terracotta-light shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal + Credit */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <p className="font-mono text-center sm:text-left">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}
          </p>

          <a
            href={SITE_CONFIG.developerCredit.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white font-mono transition-colors"
          >
            <span>Desarrollado por</span>
            <strong className="text-white">{SITE_CONFIG.developerCredit.name}</strong>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
