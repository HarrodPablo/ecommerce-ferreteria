import {
  ArrowRight,
  Building2,
  ChevronRight,
  ClipboardList,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CATALOGO,
  CATEGORIAS,
  MARCAS,
  getTotalSkusCount,
} from '../../assets/catalogo';
import ferreteriaBg from '../../assets/catalogo/ferreteria.jpg';
import ProductCard from '../../components/shop/ProductCard';
import SITE_CONFIG from '../../config/siteConfig';

const QUICK_SKU_CHIPS = ['PP 102', 'PP 138', 'PP 200', 'PP 215'];

const HomePage = () => {
  const navigate = useNavigate();

  const totalSkus = useMemo(() => getTotalSkusCount(), []);
  const featuredProducts = useMemo(
    () => CATALOGO.filter((p) => p.featured).slice(0, 8),
    []
  );
  const bannerSamples = useMemo(
    () =>
      ['codo-hh', 'te-hhh', 'union-doble', 'cano-pp-tricapa-6m-baires']
        .map((id) => CATALOGO.find((p) => p.id === id))
        .filter(Boolean),
    []
  );

  return (
    <div className="bg-[#F3F4F6]">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-4 sm:py-5 space-y-5">
        {/* 1. HORIZONTAL INDUSTRIAL COMMERCIAL BANNER */}
        <section className="bg-white border border-slate-300 rounded-[3px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Commercial Copy Panel */}
          <div className="lg:col-span-7 bg-petrol text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border-b-4 lg:border-b-0 lg:border-r-4 border-terracotta">
            {/* Background Hardware Photo + Dark Gradient Scrim for Text Contrast */}
            <img
              src={ferreteriaBg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B1626]/90 via-[#13243B]/75 to-[#13243B]/55 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-widest text-terracotta-light mb-2 [text-shadow:0_1px_4px_rgba(0,0,0,0.75)]">
                <span>DISTRIBUCIÓN MAYORISTA · TUCUMÁN Y NOA</span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.05] uppercase tracking-wide text-white mb-3 [text-shadow:0_2px_10px_rgba(0,0,0,0.7)]">
                Línea Completa de Polipropileno Roscado
              </h1>

              <p className="text-sm text-slate-100 max-w-xl leading-relaxed mb-5 [text-shadow:0_1px_6px_rgba(0,0,0,0.75)]">
                {CATALOGO.length} familias y {totalSkus} códigos SKU de accesorios GP y caños bicapa/tricapa Baires. Elegí la medida, armá tu lista de pedido y cotizá directo por WhatsApp.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/catalogo"
                  className="btn-terracotta font-heading text-base uppercase tracking-wider px-5 py-2.5 shadow-sm"
                >
                  Ver Catálogo Completo
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/quiero-ser-cliente"
                  className="inline-flex items-center justify-center gap-2 bg-petrol-dark/50 border border-white/75 hover:bg-white/15 text-white font-heading font-bold text-base uppercase tracking-wider px-5 py-2.5 rounded-[3px] transition-colors backdrop-blur-[1px]"
                >
                  Solicitar Cuenta Mayorista
                </Link>
              </div>
            </div>

            {/* Direct SKU Search Shortcuts */}
            <div className="relative z-10 mt-6 pt-4 border-t border-white/20 flex items-center flex-wrap gap-2 text-xs">
              <span className="text-slate-200 font-medium">Búsqueda rápida por SKU:</span>
              {QUICK_SKU_CHIPS.map((sku) => (
                <button
                  key={sku}
                  type="button"
                  onClick={() => navigate(`/catalogo?q=${encodeURIComponent(sku)}`)}
                  className="font-mono text-xs font-semibold bg-petrol-dark/85 hover:bg-terracotta text-white border border-white/30 px-2 py-0.5 rounded-[2px] transition-colors"
                >
                  {sku}
                </button>
              ))}
            </div>
          </div>

          {/* Right Real Product Technical Showcase (2x2 clean white grid) */}
          <div className="lg:col-span-5 bg-white p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
              <span className="font-heading font-bold text-sm uppercase tracking-wider text-petrol">
                Artículos de Mayor Rotación
              </span>
              <span className="font-mono text-[11px] text-slate-500">GP · BAIRES</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 flex-1">
              {bannerSamples.map((item) => (
                <Link
                  key={item.id}
                  to={`/producto/${item.slug}`}
                  className="border border-slate-200 hover:border-petrol rounded-[2px] p-2.5 flex flex-col items-center justify-between bg-white group transition-colors"
                >
                  <div className="w-full flex items-center justify-between text-[10px] mb-1">
                    <span className="font-mono font-bold text-petrol">
                      {item.variants[0]?.sku}
                    </span>
                    <span className="font-semibold text-slate-400 uppercase">
                      {item.brand}
                    </span>
                  </div>
                  <div className="h-20 w-full flex items-center justify-center p-1">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="font-heading font-bold text-sm text-slate-800 group-hover:text-terracotta text-center leading-tight mt-1 line-clamp-1">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 2. SLIM OPERATIONAL BAR (Estilo Easy / Distribuidora Real) */}
        <section className="bg-white border border-slate-300 rounded-[3px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="px-4 py-3 flex items-center gap-3">
            <Truck className="w-5 h-5 text-terracotta shrink-0" />
            <div className="leading-tight">
              <p className="font-heading font-bold text-sm uppercase text-petrol">
                Envíos Tucumán y NOA
              </p>
              <p className="text-xs text-slate-500">Reparto local y despachos por expreso</p>
            </div>
          </div>

          <div className="px-4 py-3 flex items-center gap-3">
            <Building2 className="w-5 h-5 text-terracotta shrink-0" />
            <div className="leading-tight">
              <p className="font-heading font-bold text-sm uppercase text-petrol">
                Atención a Gremio y Comercios
              </p>
              <p className="text-xs text-slate-500">Ferreterías, corralones y plomeros</p>
            </div>
          </div>

          <div className="px-4 py-3 flex items-center gap-3">
            <ClipboardList className="w-5 h-5 text-terracotta shrink-0" />
            <div className="leading-tight">
              <p className="font-heading font-bold text-sm uppercase text-petrol">
                Pedido Exacto por SKU
              </p>
              <p className="text-xs text-slate-500">Medidas verificadas sin errores</p>
            </div>
          </div>

          <div className="px-4 py-3 flex items-center gap-3">
            <MessageCircle className="w-5 h-5 text-whatsapp shrink-0" />
            <div className="leading-tight">
              <p className="font-heading font-bold text-sm uppercase text-petrol">
                Cotización por WhatsApp
              </p>
              <p className="text-xs text-slate-500">Respuesta directa de ventas</p>
            </div>
          </div>
        </section>

        {/* 3. CATEGORIES & BRANDS QUICK ACCESS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Categories (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORIAS.map((cat) => {
              const catProducts = CATALOGO.filter((p) => p.category === cat.name);
              const catSkus = catProducts.reduce((sum, p) => sum + p.variants.length, 0);

              return (
                <Link
                  key={cat.id}
                  to={`/catalogo?categoria=${encodeURIComponent(cat.name)}`}
                  className="bg-white border border-slate-300 hover:border-petrol rounded-[3px] p-4 flex items-center gap-4 group transition-colors"
                >
                  <div className="w-24 h-24 bg-white border border-slate-200 p-2 flex items-center justify-center shrink-0">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11px] font-bold text-terracotta uppercase">
                      {catProducts.length} productos · {catSkus} SKUs
                    </span>
                    <h2 className="font-heading font-extrabold text-xl uppercase leading-tight text-petrol group-hover:text-terracotta transition-colors mt-0.5">
                      {cat.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 mt-2 group-hover:text-petrol">
                      Ver rubro completo <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Brands Box (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-slate-300 rounded-[3px] p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
              <h2 className="font-heading font-extrabold text-base uppercase tracking-wider text-petrol">
                Filtrar por Marca
              </h2>
              <Link
                to="/marcas"
                className="text-xs font-semibold text-terracotta hover:underline"
              >
                Ver info
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2.5 flex-1">
              {MARCAS.map((brand) => {
                const count = CATALOGO.filter((p) => p.brand === brand.name).length;
                return (
                  <Link
                    key={brand.id}
                    to={`/catalogo?marca=${encodeURIComponent(brand.name)}`}
                    className="border border-slate-200 hover:border-petrol rounded-[2px] p-3 flex flex-col justify-between bg-[#FAFAFA] hover:bg-white transition-colors"
                  >
                    <span
                      className="inline-block w-fit font-heading font-extrabold text-sm uppercase tracking-wider text-white px-2 py-0.5 rounded-[2px]"
                      style={{ backgroundColor: brand.accent }}
                    >
                      {brand.name}
                    </span>
                    <div className="mt-2">
                      <p className="text-xs font-bold text-slate-800 leading-tight">
                        {brand.fullName}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500 mt-0.5">
                        {count} líneas
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. DENSE FEATURED PRODUCTS GRID */}
        <section>
          <div className="flex items-center justify-between gap-4 border-b-2 border-petrol pb-2 mb-4">
            <div>
              <h2 className="font-heading font-extrabold text-2xl uppercase tracking-wide text-petrol">
                Catálogo Destacado
              </h2>
            </div>
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-1 font-heading font-bold text-sm uppercase tracking-wider text-terracotta hover:text-petrol transition-colors"
            >
              Ver los {CATALOGO.length} productos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 5. COMPACT B2B ACCOUNT STRIP */}
        <section className="bg-white border border-slate-300 border-l-4 border-l-terracotta rounded-[3px] p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="font-heading font-extrabold text-xl uppercase text-petrol">
              ¿Sos ferretería, corralón o instalador en Tucumán / NOA?
            </p>
            <p className="text-sm text-slate-600">
              Solicitá el alta de tu cuenta en {SITE_CONFIG.shortName} y nuestro administrador te habilitará el acceso comercial.
            </p>
          </div>
          <Link
            to="/quiero-ser-cliente"
            className="btn-terracotta font-heading text-base uppercase tracking-wider px-5 py-2.5 shrink-0"
          >
            Quiero ser cliente
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
