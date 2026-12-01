import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  MessageCircle,
  Plus,
  Minus,
  Check,
  Package,
  ClipboardList,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { CATALOGO, getProductBySlug } from '../../assets/catalogo';
import useCartStore from '../../store/cart.store';
import useClientAuthStore from '../../store/clientAuth.store';
import { buildProductConsultaLink } from '../../utils/whatsapp';
import ProductCard from '../../components/shop/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem, items, openDrawer } = useCartStore();
  const { client, isAuthenticated } = useClientAuthStore();

  const product = getProductBySlug(id);
  const initialSkuParam = searchParams.get('sku');

  const [qtyState, setQtyState] = useState({ forId: id, value: 1 });
  const quantity = qtyState.forId === id ? qtyState.value : 1;
  const setQuantity = (updater) => {
    setQtyState((prev) => {
      const base = prev.forId === id ? prev.value : 1;
      const next = typeof updater === 'function' ? updater(base) : updater;
      return { forId: id, value: next };
    });
  };

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="font-heading font-extrabold text-3xl uppercase text-petrol mb-2">
          Producto no encontrado
        </h1>
        <p className="text-slate-600 text-sm mb-5">
          El código o producto solicitado no existe en el catálogo actual.
        </p>
        <Link to="/catalogo" className="btn-petrol text-sm">
          <ArrowLeft className="w-4 h-4" />
          Volver al Catálogo
        </Link>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.sku === initialSkuParam) || product.variants[0];

  const handleSelectVariant = (sku) => {
    setSearchParams({ sku }, { replace: true });
  };

  const handleAddVariant = (variant, qty = 1) => {
    addItem({
      sku: variant.sku,
      productId: product.id,
      slug: product.slug,
      productName: product.name,
      measure: variant.measure,
      brand: product.brand,
      category: product.category,
      image: product.image,
      quantity: qty,
    });

    toast.success(
      (t) => (
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <div>
            <p className="font-semibold text-slate-900">
              +{qty} u. · {product.name} ({variant.measure})
            </p>
            <p className="font-mono text-xs text-slate-500">CÓD: {variant.sku}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              toast.dismiss(t.id);
              openDrawer();
            }}
            className="text-xs font-bold text-terracotta underline shrink-0"
          >
            Ver lista
          </button>
        </div>
      ),
      { duration: 2600 }
    );
  };

  const whatsappUrl = buildProductConsultaLink({
    productName: product.name,
    measure: activeVariant.measure,
    sku: activeVariant.sku,
    client: isAuthenticated ? client : null,
  });

  const relatedProducts = CATALOGO.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-5 sm:py-7">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 flex-wrap">
          <Link to="/" className="hover:text-petrol">
            Inicio
          </Link>
          <span>/</span>
          <Link to="/catalogo" className="hover:text-petrol">
            Catálogo
          </Link>
          <span>/</span>
          <Link
            to={`/catalogo?categoria=${encodeURIComponent(product.category)}`}
            className="hover:text-petrol"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="font-semibold text-petrol">{product.name}</span>
        </nav>

        {/* Main Technical Product Sheet */}
        <div className="bg-white border border-slate-300 rounded-[3px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Product Image */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-10 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 relative">
            <div className="w-full flex items-center justify-between mb-4">
              <span
                className={`text-xs font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-[2px] text-white ${
                  product.brand === 'Baires' ? 'bg-petrol' : 'bg-terracotta'
                }`}
              >
                Marca {product.brand}
              </span>
              <span className="font-mono text-xs font-bold text-petrol bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-[2px]">
                SKU {activeVariant.sku}
              </span>
            </div>

            <div className="w-full max-w-xs aspect-square flex items-center justify-center">
              {product.image ? (
                <img
                  src={product.image}
                  alt={`${product.name} ${activeVariant.measure}`}
                  className="w-full h-full object-contain"
                />
              ) : (
                <Package className="w-16 h-16 text-slate-300" />
              )}
            </div>
          </div>

          {/* Right: Specs & Variant Selection */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {product.category}
            </p>
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase text-petrol leading-tight mt-0.5 mb-2">
              {product.name}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {product.description}
            </p>

            {/* Active SKU Summary Box */}
            <div className="bg-[#F8FAFC] border border-slate-300 rounded-[2px] p-3.5 mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-500">
                  Artículo seleccionado
                </span>
                <p className="font-heading font-bold text-xl uppercase text-slate-900">
                  {activeVariant.label}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="block text-[10px] uppercase font-bold text-slate-500">
                  Código interno
                </span>
                <span className="inline-block font-mono text-lg font-bold text-petrol bg-white border border-slate-300 px-2.5 py-0.5 rounded-[2px]">
                  {activeVariant.sku}
                </span>
              </div>
            </div>

            {/* Measure Buttons */}
            <div className="mb-5">
              <span className="block text-xs font-bold uppercase text-slate-700 mb-2">
                Seleccioná la medida ({product.variants.length} opciones):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {product.variants.map((variant) => {
                  const isSelected = variant.sku === activeVariant.sku;
                  return (
                    <button
                      key={variant.sku}
                      type="button"
                      onClick={() => handleSelectVariant(variant.sku)}
                      className={`px-3 py-1.5 rounded-[2px] text-xs font-semibold border transition-colors flex items-center gap-2 ${
                        isSelected
                          ? 'bg-petrol text-white border-petrol'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-petrol hover:text-petrol'
                      }`}
                    >
                      <span>{variant.measure}</span>
                      <span
                        className={`font-mono text-[11px] ${
                          isSelected ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {variant.sku}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 mb-6">
              <div className="inline-flex items-center justify-between border border-slate-300 rounded-[2px] bg-white h-11 sm:w-28 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Restar cantidad"
                  className="px-2.5 h-full text-slate-600 hover:bg-slate-100"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono font-bold text-sm text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Sumar cantidad"
                  className="px-2.5 h-full text-slate-600 hover:bg-slate-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAddVariant(activeVariant, quantity)}
                className="flex-1 btn-petrol h-11 font-heading text-base uppercase tracking-wider"
              >
                <ClipboardList className="w-4 h-4" />
                Sumar a Lista ({activeVariant.sku})
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 btn-whatsapp h-11 font-heading text-base uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar WhatsApp
              </a>
            </div>

            {/* Technical Spec Table */}
            <div className="border-t border-slate-200 pt-4 mt-auto">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                <div className="flex justify-between sm:block border-b sm:border-b-0 border-slate-100 pb-1.5 sm:pb-0">
                  <dt className="font-bold uppercase text-slate-400">Material</dt>
                  <dd className="font-semibold text-slate-800">{product.material}</dd>
                </div>
                <div className="flex justify-between sm:block">
                  <dt className="font-bold uppercase text-slate-400">Conexión</dt>
                  <dd className="font-semibold text-slate-800">{product.connection}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Full Variants / SKU Technical Table */}
        <section className="mt-6 bg-white border border-slate-300 rounded-[3px] overflow-hidden">
          <div className="px-5 py-3 bg-petrol text-white flex items-center justify-between">
            <h2 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
              Tabla de Medidas y Códigos SKU — {product.name}
            </h2>
            <span className="font-mono text-xs text-slate-300">
              {product.variants.length} variantes
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-100 text-[11px] uppercase tracking-wider text-slate-600">
                  <th className="py-2.5 px-5 font-bold">Código SKU</th>
                  <th className="py-2.5 px-4 font-bold">Descripción</th>
                  <th className="py-2.5 px-4 font-bold">Medida</th>
                  <th className="py-2.5 px-5 font-bold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {product.variants.map((variant) => {
                  const inList = items.find((i) => i.sku === variant.sku);
                  const isActive = variant.sku === activeVariant.sku;
                  const rowWa = buildProductConsultaLink({
                    productName: product.name,
                    measure: variant.measure,
                    sku: variant.sku,
                    client: isAuthenticated ? client : null,
                  });

                  return (
                    <tr
                      key={variant.sku}
                      className={isActive ? 'bg-petrol-50/70' : 'hover:bg-slate-50'}
                    >
                      <td className="py-2.5 px-5 font-mono font-bold text-petrol whitespace-nowrap">
                        {variant.sku}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-slate-800">
                        {variant.label}
                      </td>
                      <td className="py-2.5 px-4 whitespace-nowrap">
                        <span className="inline-block font-mono text-xs font-semibold bg-slate-100 border border-slate-200 text-slate-800 px-2 py-0.5 rounded-[2px]">
                          {variant.measure}
                        </span>
                      </td>
                      <td className="py-2.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <a
                            href={rowWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-whatsapp border border-whatsapp/40 hover:bg-whatsapp hover:text-white px-2.5 py-1 rounded-[2px] transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Consultar
                          </a>
                          <button
                            type="button"
                            onClick={() => handleAddVariant(variant, 1)}
                            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-[2px] border transition-colors ${
                              inList
                                ? 'bg-petrol-50 text-petrol border-petrol hover:bg-petrol hover:text-white'
                                : 'bg-petrol text-white border-petrol hover:bg-petrol-hover'
                            }`}
                          >
                            {inList ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                ({inList.quantity})
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                Sumar
                              </>
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-8">
            <h2 className="font-heading font-extrabold text-2xl uppercase text-petrol border-b-2 border-petrol pb-1.5 mb-4">
              Más en {product.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
