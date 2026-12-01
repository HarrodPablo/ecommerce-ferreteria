import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATALOGO, MARCAS } from '../../assets/catalogo';

const BrandsPage = () => {
  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="border-b-2 border-petrol pb-3 mb-6">
          <p className="font-mono text-xs font-bold uppercase text-terracotta">
            LÍNEAS OFICIALES EN STOCK
          </p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase text-petrol">
            Marcas que Distribuimos
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {MARCAS.map((brand) => {
            const products = CATALOGO.filter((p) => p.brand === brand.name);
            const skuCount = products.reduce((sum, p) => sum + p.variants.length, 0);
            const sampleProducts = products.slice(0, 4);

            return (
              <div
                key={brand.id}
                className="bg-white border border-slate-300 rounded-[3px] overflow-hidden flex flex-col"
              >
                <div className="p-5 sm:p-6 border-b border-slate-200">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-[2px] flex items-center justify-center font-heading font-extrabold text-white text-xl shrink-0"
                        style={{ backgroundColor: brand.accent }}
                      >
                        {brand.name === 'GP' ? 'GP' : 'BA'}
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase text-slate-400">
                          {brand.origin}
                        </span>
                        <h2 className="font-heading font-extrabold text-2xl uppercase text-petrol leading-none">
                          {brand.fullName}
                        </h2>
                      </div>
                    </div>

                    <span className="font-mono text-xs font-bold bg-slate-100 text-petrol border border-slate-300 px-2 py-1 rounded-[2px] shrink-0">
                      {products.length} prod · {skuCount} SKUs
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {brand.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {brand.lines.map((line) => (
                      <span
                        key={line}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-300 px-2.5 py-1 rounded-[2px]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-whatsapp" />
                        {line}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 bg-[#FAFAFA] flex-1 flex flex-col justify-between gap-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {sampleProducts.map((prod) => (
                      <Link
                        key={prod.id}
                        to={`/producto/${prod.slug}`}
                        className="bg-white border border-slate-200 hover:border-petrol rounded-[2px] p-2 text-center transition-colors group"
                      >
                        <div className="h-20 flex items-center justify-center p-1 mb-1">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <p className="font-heading font-bold text-sm uppercase text-slate-800 line-clamp-1">
                          {prod.name}
                        </p>
                        <p className="font-mono text-[10px] text-slate-500">
                          {prod.variants[0]?.sku}
                        </p>
                      </Link>
                    ))}
                  </div>

                  <Link
                    to={`/catalogo?marca=${encodeURIComponent(brand.name)}`}
                    className="btn-petrol w-full font-heading text-base uppercase tracking-wider"
                  >
                    Ver catálogo {brand.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BrandsPage;
