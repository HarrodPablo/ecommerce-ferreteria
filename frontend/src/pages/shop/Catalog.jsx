import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  SlidersHorizontal,
  SearchX,
  LayoutGrid,
  List,
  Hash,
} from 'lucide-react';
import {
  CATEGORIAS,
  MARCAS,
  MEDIDAS_FILTRO,
  CATALOGO,
  filterCatalog,
  matchesMeasureFilter,
} from '../../assets/catalogo';
import ProductCard from '../../components/shop/ProductCard';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('categoria') || '';
  const selectedBrand = searchParams.get('marca') || '';
  const selectedMeasure = searchParams.get('medida') || '';

  const updateParam = (key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      return next;
    });
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const results = useMemo(
    () =>
      filterCatalog({
        query,
        category: selectedCategory,
        brand: selectedBrand,
        measure: selectedMeasure,
      }),
    [query, selectedCategory, selectedBrand, selectedMeasure]
  );

  const totalMatchingSkus = useMemo(
    () => results.reduce((sum, r) => sum + r.product.variants.length, 0),
    [results]
  );

  const exactSkuHighlight = useMemo(() => {
    if (!query.trim()) return null;
    return results.find((r) => r.matchedVariant) || null;
  }, [query, results]);

  const activeFiltersCount = [
    query,
    selectedCategory,
    selectedBrand,
    selectedMeasure,
  ].filter(Boolean).length;

  const sidebarContent = (
    <div className="space-y-5">
      {/* Filtro: Categorías */}
      <div>
        <h3 className="font-heading font-extrabold text-sm uppercase tracking-wider text-petrol border-b border-slate-200 pb-1.5 mb-2.5">
          Categoría
        </h3>
        <ul className="space-y-1 text-xs sm:text-[13px]">
          <li>
            <button
              type="button"
              onClick={() => updateParam('categoria', '')}
              className={`w-full flex items-center justify-between px-2 py-1.5 rounded-[2px] text-left transition-colors ${
                !selectedCategory
                  ? 'bg-petrol text-white font-semibold'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>Todas las líneas</span>
              <span className="font-mono text-[11px] opacity-80">{CATALOGO.length}</span>
            </button>
          </li>
          {CATEGORIAS.map((cat) => {
            const count = CATALOGO.filter((p) => p.category === cat.name).length;
            const active = selectedCategory === cat.name;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => updateParam('categoria', active ? '' : cat.name)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded-[2px] text-left transition-colors ${
                    active
                      ? 'bg-petrol text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate pr-2">{cat.name}</span>
                  <span className="font-mono text-[11px] opacity-80">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Filtro: Marcas */}
      <div>
        <h3 className="font-heading font-extrabold text-sm uppercase tracking-wider text-petrol border-b border-slate-200 pb-1.5 mb-2.5">
          Marca
        </h3>
        <ul className="space-y-1 text-xs sm:text-[13px]">
          {MARCAS.map((brand) => {
            const count = CATALOGO.filter((p) => p.brand === brand.name).length;
            const active = selectedBrand === brand.name;
            return (
              <li key={brand.id}>
                <label className="flex items-center justify-between px-2 py-1.5 rounded-[2px] hover:bg-slate-100 cursor-pointer">
                  <span className="flex items-center gap-2 text-slate-700 font-medium">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => updateParam('marca', active ? '' : brand.name)}
                      className="w-3.5 h-3.5 accent-terracotta rounded-[2px]"
                    />
                    <span>{brand.fullName}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{count}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Filtro: Medida / Diámetro */}
      <div>
        <h3 className="font-heading font-extrabold text-sm uppercase tracking-wider text-petrol border-b border-slate-200 pb-1.5 mb-2.5">
          Medida / Diámetro
        </h3>
        <ul className="space-y-1 text-xs sm:text-[13px]">
          {MEDIDAS_FILTRO.map((m) => {
            const count = CATALOGO.filter(
              (p) => matchesMeasureFilter(p, m.id).matched
            ).length;
            const active = selectedMeasure === m.id;
            return (
              <li key={m.id}>
                <label className="flex items-center justify-between px-2 py-1.5 rounded-[2px] hover:bg-slate-100 cursor-pointer">
                  <span className="flex items-center gap-2 text-slate-700 font-medium">
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => updateParam('medida', active ? '' : m.id)}
                      className="w-3.5 h-3.5 accent-petrol rounded-[2px]"
                    />
                    <span>{m.label}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{count}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {activeFiltersCount > 0 && (
        <button
          type="button"
          onClick={() => {
            clearAllFilters();
            setMobileFiltersOpen(false);
          }}
          className="w-full py-2 text-xs font-bold uppercase tracking-wider text-terracotta border border-terracotta rounded-[2px] hover:bg-terracotta hover:text-white transition-colors"
        >
          Limpiar filtros ({activeFiltersCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {/* Breadcrumb & Title Header */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-300 pb-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1">
              <Link to="/" className="hover:text-petrol">
                Inicio
              </Link>
              <span>/</span>
              <span className="font-semibold text-petrol">Catálogo</span>
              {selectedCategory && (
                <>
                  <span>/</span>
                  <span className="text-slate-700">{selectedCategory}</span>
                </>
              )}
            </div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl uppercase tracking-wide text-petrol leading-none">
              {selectedCategory || 'Catálogo de Polipropileno'}
            </h1>
          </div>
          <p className="text-xs text-slate-600">
            Sin precios publicados · Cotización directa por SKU vía WhatsApp
          </p>
        </div>

        {/* Main 2-Column Hardware Store Layout (Left Sidebar + Dense Grid/List) */}
        <div className="flex flex-col lg:flex-row gap-5 items-start">
          {/* Desktop Left Vertical Filter Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 bg-white border border-slate-300 rounded-[3px] p-4 sticky top-[76px]">
            {sidebarContent}
          </aside>

          {/* Main Catalog Column */}
          <div className="flex-1 min-w-0 w-full">
            {/* Toolbar: Filter Input + Results Count + Mobile Filters + Grid/List Toggle */}
            <div className="bg-white border border-slate-300 rounded-[3px] p-3 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Inline Catalog Filter Input */}
              <div className="relative flex-1 max-w-md flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => updateParam('q', e.target.value)}
                  placeholder='Filtrar por SKU (ej: PP 138), nombre o marca...'
                  aria-label="Filtrar catálogo"
                  className="w-full pl-9 pr-8 py-2 bg-[#F8FAFC] focus:bg-white border border-slate-300 focus:border-petrol rounded-[2px] text-xs sm:text-sm text-slate-900 outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => updateParam('q', '')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2.5 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-3">
                {/* Mobile Filter Button */}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider bg-petrol text-white rounded-[2px]"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filtros {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}
                </button>

                <span className="text-xs text-slate-600 font-medium">
                  <strong className="text-petrol">{results.length}</strong> productos ·{' '}
                  <span className="font-mono">{totalMatchingSkus}</span> SKUs
                </span>

                {/* View Mode Toggle: Grid / Technical List */}
                <div
                  className="inline-flex border border-slate-300 rounded-[2px] overflow-hidden"
                  role="group"
                  aria-label="Cambiar vista del catálogo"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    title="Vista Grilla"
                    aria-label="Vista Grilla"
                    className={`p-2 transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-petrol text-white'
                        : 'bg-white text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    title="Vista Lista Técnica"
                    aria-label="Vista Lista Técnica"
                    className={`p-2 border-l border-slate-300 transition-colors ${
                      viewMode === 'list'
                        ? 'bg-petrol text-white'
                        : 'bg-white text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Tags & SKU Match Strip */}
            {(activeFiltersCount > 0 || exactSkuHighlight) && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-slate-300 text-xs font-semibold text-petrol px-2.5 py-1 rounded-[2px]">
                    {selectedCategory}
                    <button
                      type="button"
                      onClick={() => updateParam('categoria', '')}
                      aria-label="Quitar categoría"
                    >
                      <X className="w-3 h-3 text-slate-500 hover:text-terracotta" />
                    </button>
                  </span>
                )}
                {selectedBrand && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-slate-300 text-xs font-semibold text-petrol px-2.5 py-1 rounded-[2px]">
                    Marca: {selectedBrand}
                    <button
                      type="button"
                      onClick={() => updateParam('marca', '')}
                      aria-label="Quitar marca"
                    >
                      <X className="w-3 h-3 text-slate-500 hover:text-terracotta" />
                    </button>
                  </span>
                )}
                {selectedMeasure && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-slate-300 text-xs font-semibold text-petrol px-2.5 py-1 rounded-[2px]">
                    Medida: {MEDIDAS_FILTRO.find((m) => m.id === selectedMeasure)?.label || selectedMeasure}
                    <button
                      type="button"
                      onClick={() => updateParam('medida', '')}
                      aria-label="Quitar medida"
                    >
                      <X className="w-3 h-3 text-slate-500 hover:text-terracotta" />
                    </button>
                  </span>
                )}
                {exactSkuHighlight && (
                  <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-300 text-amber-950 text-xs px-2.5 py-1 rounded-[2px]">
                    <Hash className="w-3.5 h-3.5 text-terracotta shrink-0" />
                    Código{' '}
                    <strong className="font-mono">{exactSkuHighlight.matchedVariant.sku}</strong>{' '}
                    preseleccionado en <strong>{exactSkuHighlight.product.name}</strong> (
                    {exactSkuHighlight.matchedVariant.measure})
                  </span>
                )}
              </div>
            )}

            {/* Products Grid or Technical List */}
            {results.length > 0 ? (
              viewMode === 'list' ? (
                <div className="space-y-2.5">
                  {results.map(({ product, matchedVariant }) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      matchedVariant={matchedVariant}
                      viewMode="list"
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3.5">
                  {results.map(({ product, matchedVariant }) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      matchedVariant={matchedVariant}
                      viewMode="grid"
                    />
                  ))}
                </div>
              )
            ) : (
              <div className="bg-white border border-slate-300 rounded-[3px] py-14 px-6 text-center">
                <SearchX className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h2 className="font-heading font-extrabold text-xl uppercase text-petrol mb-1">
                  No se encontraron productos
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mb-5">
                  Probá con otro código (ej:{' '}
                  <span className="font-mono font-semibold text-petrol">PP 101</span>,{' '}
                  <span className="font-mono font-semibold text-petrol">PP 138</span>) o quitá alguno de los filtros.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="btn-petrol text-xs uppercase tracking-wider"
                >
                  Restablecer catálogo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/55 flex"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="bg-white w-72 max-w-[85vw] h-full p-4 overflow-y-auto shadow-2xl border-r border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <span className="font-heading font-extrabold text-lg uppercase text-petrol">
                Filtrar Catálogo
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Cerrar filtros"
                className="p-1 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;
