import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Plus, Check, Package } from 'lucide-react';
import toast from 'react-hot-toast';
import useCartStore from '../../store/cart.store';
import useClientAuthStore from '../../store/clientAuth.store';
import { buildProductConsultaLink } from '../../utils/whatsapp';

const ProductCard = ({ product, matchedVariant = null, viewMode = 'grid' }) => {
  const { addItem, items, openDrawer } = useCartStore();
  const { client, isAuthenticated } = useClientAuthStore();

  const matchKey = matchedVariant?.sku || null;
  const [manualSelection, setManualSelection] = useState({
    forMatch: matchKey,
    sku: null,
  });

  const selectedSku =
    manualSelection.forMatch === matchKey && manualSelection.sku
      ? manualSelection.sku
      : matchKey || product.variants[0]?.sku;

  const handleSelectSku = (sku) => {
    setManualSelection({ forMatch: matchKey, sku });
  };

  const activeVariant =
    product.variants.find((v) => v.sku === selectedSku) || product.variants[0];

  const existingInList = items.find((i) => i.sku === activeVariant.sku);

  const whatsappUrl = buildProductConsultaLink({
    productName: product.name,
    measure: activeVariant.measure,
    sku: activeVariant.sku,
    client: isAuthenticated ? client : null,
  });

  const handleAddToList = () => {
    addItem({
      sku: activeVariant.sku,
      productId: product.id,
      slug: product.slug,
      productName: product.name,
      measure: activeVariant.measure,
      brand: product.brand,
      category: product.category,
      image: product.image,
      quantity: 1,
    });

    toast.success(
      (t) => (
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <div>
            <p className="font-semibold text-slate-900">
              Sumado: {product.name} ({activeVariant.measure})
            </p>
            <p className="font-mono text-xs text-slate-500">CÓD: {activeVariant.sku}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              toast.dismiss(t.id);
              openDrawer();
            }}
            className="text-xs font-bold text-terracotta hover:text-terracotta-hover underline shrink-0"
          >
            Ver lista
          </button>
        </div>
      ),
      { duration: 2600 }
    );
  };

  const detailUrl = `/producto/${product.slug}?sku=${encodeURIComponent(activeVariant.sku)}`;

  // ── VISTA LISTA TÉCNICA (FILA COMPACTA DE DISTRIBUIDORA) ──
  if (viewMode === 'list') {
    return (
      <article
        className={`bg-white border rounded-[3px] p-3 flex flex-col md:flex-row md:items-center gap-3.5 transition-colors ${
          matchedVariant
            ? 'border-terracotta ring-1 ring-terracotta/40'
            : 'border-slate-300 hover:border-petrol/60'
        }`}
      >
        {/* Thumbnail */}
        <Link
          to={detailUrl}
          className="w-20 h-20 bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={`${product.name} ${activeVariant.measure}`}
              loading="lazy"
              className="w-full h-full object-contain"
            />
          ) : (
            <Package className="w-8 h-8 text-slate-300" />
          )}
        </Link>

        {/* Product Info + Measure Buttons */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center flex-wrap gap-2 mb-1">
            <span
              className={`text-[10px] font-heading font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] text-white ${
                product.brand === 'Baires' ? 'bg-petrol' : 'bg-terracotta'
              }`}
            >
              {product.brand}
            </span>
            <span className="text-[11px] font-medium text-slate-500 uppercase">
              {product.category}
            </span>
            {matchedVariant && (
              <span className="font-mono text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded-[2px]">
                SKU COINCIDENTE
              </span>
            )}
          </div>

          <Link
            to={detailUrl}
            className="font-heading font-extrabold text-xl uppercase leading-tight text-slate-900 hover:text-petrol transition-colors block mb-2"
          >
            {product.name}
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 mr-1">Medida:</span>
            {product.variants.map((variant) => {
              const isSelected = variant.sku === activeVariant.sku;
              const isMatched = matchedVariant?.sku === variant.sku;
              return (
                <button
                  key={variant.sku}
                  type="button"
                  onClick={() => handleSelectSku(variant.sku)}
                  className={`px-2 py-0.5 rounded-[2px] text-xs font-semibold border transition-colors ${
                    isSelected
                      ? isMatched
                        ? 'bg-terracotta text-white border-terracotta'
                        : 'bg-petrol text-white border-petrol'
                      : 'bg-slate-50 text-slate-700 border-slate-300 hover:border-petrol hover:text-petrol'
                  }`}
                >
                  {variant.measure}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Technical SKU Column + Direct Actions */}
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2 pt-2.5 md:pt-0 border-t md:border-t-0 md:border-l border-slate-200 md:pl-4 shrink-0 md:w-52">
          <div className="text-left md:text-right">
            <span className="block text-[10px] font-semibold uppercase text-slate-400">
              Código SKU
            </span>
            <span className="font-mono text-base font-bold text-petrol">
              {activeVariant.sku}
            </span>
          </div>

          <div className="flex items-center gap-1.5 w-auto md:w-full">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-xs py-2 px-2.5 rounded-[2px] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Consultar</span>
            </a>

            <button
              type="button"
              onClick={handleAddToList}
              className={`flex-1 inline-flex items-center justify-center gap-1 font-semibold text-xs py-2 px-2.5 rounded-[2px] border transition-colors ${
                existingInList
                  ? 'bg-petrol-50 text-petrol border-petrol hover:bg-petrol hover:text-white'
                  : 'bg-petrol hover:bg-petrol-hover text-white border-petrol'
              }`}
            >
              {existingInList ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>({existingInList.quantity})</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 shrink-0" />
                  <span>Lista</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>
    );
  }

  // ── VISTA GRILLA COMPACTA (TARJETA FERRETERA RECTANGULAR) ──
  return (
    <article
      className={`bg-white border rounded-[3px] overflow-hidden flex flex-col transition-all ${
        matchedVariant
          ? 'border-terracotta ring-1 ring-terracotta/50'
          : 'border-slate-300 hover:border-petrol/70 hover:shadow-card-hover'
      }`}
    >
      {/* Technical Top Header Bar: Brand + Live Monospace SKU */}
      <div className="px-3 py-1.5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-2">
        <span
          className={`text-[10px] font-heading font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] text-white ${
            product.brand === 'Baires' ? 'bg-petrol' : 'bg-terracotta'
          }`}
        >
          {product.brand}
        </span>

        <span className="font-mono text-xs font-bold text-petrol tracking-tight">
          {activeVariant.sku}
        </span>
      </div>

      {/* Pure White Image Stage */}
      <Link
        to={detailUrl}
        className="relative h-40 bg-white border-b border-slate-200/80 flex items-center justify-center p-4 group"
      >
        {matchedVariant && (
          <span className="absolute top-2 left-2 font-mono text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded-[2px]">
            SKU EXACTO
          </span>
        )}

        {product.image ? (
          <img
            src={product.image}
            alt={`${product.name} ${activeVariant.measure}`}
            loading="lazy"
            className="max-h-full max-w-[82%] object-contain transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <Package className="w-10 h-10 text-slate-300" />
        )}
      </Link>

      {/* Compact Hardware Info Body */}
      <div className="p-3 flex flex-col flex-1 bg-white">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 truncate">
          {product.category}
        </p>

        <Link
          to={detailUrl}
          className="font-heading font-extrabold text-lg uppercase leading-tight text-slate-900 hover:text-petrol transition-colors mt-0.5 mb-2.5 line-clamp-2"
        >
          {product.name}
        </Link>

        {/* Rectangular Measure Selector */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="font-medium">Medida:</span>
            <span className="font-mono font-semibold text-petrol">
              {activeVariant.measure}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {product.variants.map((variant) => {
              const isSelected = variant.sku === activeVariant.sku;
              const isMatched = matchedVariant?.sku === variant.sku;
              return (
                <button
                  key={variant.sku}
                  type="button"
                  onClick={() => handleSelectSku(variant.sku)}
                  className={`px-2 py-1 rounded-[2px] text-[11px] font-semibold border transition-colors ${
                    isSelected
                      ? isMatched
                        ? 'bg-terracotta text-white border-terracotta'
                        : 'bg-petrol text-white border-petrol'
                      : 'bg-[#F8FAFC] text-slate-700 border-slate-300 hover:border-petrol hover:text-petrol'
                  }`}
                >
                  {variant.measure}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Actions (Sin precios ni checkout online) */}
        <div className="mt-auto grid grid-cols-2 gap-1.5 pt-2.5 border-t border-slate-200">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-xs py-2 px-2 rounded-[2px] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Consultar</span>
          </a>

          <button
            type="button"
            onClick={handleAddToList}
            className={`inline-flex items-center justify-center gap-1 font-semibold text-xs py-2 px-2 rounded-[2px] transition-colors border ${
              existingInList
                ? 'bg-petrol-50 text-petrol border-petrol hover:bg-petrol hover:text-white'
                : 'bg-petrol hover:bg-petrol-hover text-white border-petrol'
            }`}
          >
            {existingInList ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>Lista ({existingInList.quantity})</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span>Sumar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
