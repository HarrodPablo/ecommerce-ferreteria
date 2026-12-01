import { Link } from 'react-router-dom';
import {
  Truck,
  Building2,
  Wrench,
  MapPin,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import SITE_CONFIG from '../../config/siteConfig';

const TARGET_AUDIENCE = [
  {
    icon: Building2,
    title: 'Ferreterías y Sanitarios',
    desc: 'Reposición rápida de accesorios roscados y caños con stock permanente y armado exacto por código SKU.',
  },
  {
    icon: Truck,
    title: 'Corralones de Materiales',
    desc: 'Volúmenes mayoristas, entregas programadas en Tucumán y despachos por transporte hacia todo el NOA.',
  },
  {
    icon: Wrench,
    title: 'Plomeros e Instaladores',
    desc: 'Variedad completa de medidas desde 3/8" hasta 1", niples en todos los largos y respuesta ágil por WhatsApp.',
  },
];

const NOA_PROVINCES = [
  'Tucumán (reparto propio en Capital y Gran San Miguel)',
  'Salta',
  'Jujuy',
  'Santiago del Estero',
  'Catamarca',
];

const AboutPage = () => {
  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-6 sm:py-8 space-y-6">
        <section className="bg-white border border-slate-300 border-l-4 border-l-terracotta rounded-[3px] p-6 sm:p-8">
          <p className="font-mono text-xs font-bold uppercase text-terracotta mb-1">
            QUIÉNES SOMOS
          </p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase text-petrol leading-tight mb-3">
            Distribución Mayorista para Ferreterías, Corralones y Plomeros
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            En <strong>{SITE_CONFIG.shortName}</strong> abastecemos a comercios y profesionales sanitarios de <strong>Tucumán y el NOA</strong> con líneas completas de polipropileno roscado, respaldo comercial directo y un catálogo digital pensado para cotizar por código SKU en segundos.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TARGET_AUDIENCE.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white border border-slate-300 rounded-[3px] p-5"
            >
              <div className="flex items-center gap-2.5 mb-2.5">
                <Icon className="w-5 h-5 text-terracotta shrink-0" />
                <h2 className="font-heading font-extrabold text-xl uppercase text-petrol">
                  {title}
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-white border border-slate-300 rounded-[3px] p-6">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-terracotta mb-1">
              <MapPin className="w-4 h-4" />
              <span>COBERTURA LOGÍSTICA</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl uppercase text-petrol mb-2.5">
              Envíos en Tucumán y todo el NOA
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Entregas locales en San Miguel de Tucumán y Gran Tucumán, más despachos consolidados semanales por transporte hacia el resto del Noroeste Argentino.
            </p>
            <ul className="space-y-2">
              {NOA_PROVINCES.map((prov) => (
                <li key={prov} className="flex items-center gap-2 text-sm text-slate-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-whatsapp shrink-0" />
                  <span>{prov}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-petrol text-white border-b-4 border-terracotta rounded-[3px] p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-heading font-extrabold text-2xl uppercase text-white mb-3">
                Operatoria Comercial
              </h2>
              <ol className="space-y-2.5 text-sm text-slate-200">
                <li className="flex gap-2.5">
                  <span className="font-mono font-bold text-terracotta-light">01.</span>
                  <span>Buscás el artículo por código SKU, nombre o diámetro.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono font-bold text-terracotta-light">02.</span>
                  <span>Sumás cada código a tu Lista de Pedido y la enviás por WhatsApp para cotizar.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono font-bold text-terracotta-light">03.</span>
                  <span>Solicitás tu alta mayorista y nuestro administrador te entrega credenciales de cliente.</span>
                </li>
              </ol>
            </div>

            <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap gap-2.5">
              <Link
                to="/quiero-ser-cliente"
                className="btn-terracotta font-heading text-base uppercase tracking-wider flex-1"
              >
                Quiero ser cliente
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/catalogo"
                className="inline-flex items-center justify-center border border-white/50 hover:bg-white/10 text-white font-heading font-bold text-base uppercase tracking-wider px-4 py-2.5 rounded-[3px] flex-1"
              >
                Ver Catálogo
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
