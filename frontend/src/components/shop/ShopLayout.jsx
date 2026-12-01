import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Menu,
  X,
  Home,
  LayoutGrid,
  UserPlus,
  Phone,
  LogOut,
  CheckCircle2,
  Search,
} from 'lucide-react';
import toast from 'react-hot-toast';
import SITE_CONFIG from '../../config/siteConfig';
import { filterCatalog } from '../../assets/catalogo';
import useCartStore from '../../store/cart.store';
import useClientAuthStore from '../../store/clientAuth.store';
import OrderListDrawer from './OrderListDrawer';
import ClientLoginModal from './ClientLoginModal';
import Footer from './Footer';

const NAV_LINKS = [
  { to: '/catalogo', label: 'CATÁLOGO' },
  { to: '/marcas', label: 'MARCAS' },
  { to: '/empresa', label: 'EMPRESA' },
  { to: '/contacto', label: 'CONTACTO' },
];

const ShopLayout = () => {
  const navigate = useNavigate();
  const { items, openDrawer, getTotalUnits } = useCartStore();
  const { client, isAuthenticated, openLoginModal, logout } = useClientAuthStore();

  const [menuOpen, setMenuOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const uniqueCount = items.length;
  const totalUnits = getTotalUnits();

  const liveMatches = useMemo(() => {
    if (!headerQuery.trim()) return [];
    return filterCatalog({ query: headerQuery }).slice(0, 6);
  }, [headerQuery]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleHeaderSearch = (e) => {
    e.preventDefault();
    const q = headerQuery.trim();
    setSearchFocused(false);
    if (!q) {
      navigate('/catalogo');
      return;
    }
    navigate(`/catalogo?q=${encodeURIComponent(q)}`);
  };

  const handlePickSuggestion = (product, matchedVariant) => {
    setSearchFocused(false);
    setHeaderQuery('');
    if (matchedVariant) {
      navigate(`/catalogo?q=${encodeURIComponent(matchedVariant.sku)}`);
    } else {
      navigate(`/producto/${product.slug}`);
    }
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    toast.success('Sesión cerrada');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F3F4F6] text-slate-900 pb-16 md:pb-0">
      {/* Slim Industrial Utility Strip */}
      <div className="bg-petrol-dark text-slate-300 border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 h-7 flex items-center justify-between gap-3 text-[11px]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="bg-terracotta/20 border border-terracotta/50 text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] shrink-0">
              {SITE_CONFIG.demoBadge}
            </span>
            <span className="hidden md:inline truncate text-slate-300">
              Tucumán y NOA · Distribución a Ferreterías, Corralones y Plomeros
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 shrink-0 font-mono text-[11px] text-slate-300">
            <span>WA: {SITE_CONFIG.whatsappDisplay}</span>
          </div>
        </div>
      </div>

      {/* Single-Row Compact Industrial Header */}
      <header className="bg-petrol text-white border-b-[3px] border-terracotta sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1360px] mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-3 lg:gap-4">
          {/* Left: Mobile menu + Industrial Wordmark */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden p-1.5 -ml-1 text-slate-200 hover:text-white hover:bg-white/10 rounded-[2px] transition-colors"
              aria-label="Abrir menú"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2 group shrink-0">
              <div className="w-9 h-9 bg-terracotta rounded-[2px] flex items-center justify-center font-heading font-extrabold text-white text-lg tracking-tight shrink-0 group-hover:bg-terracotta-hover transition-colors">
                S&amp;F
              </div>
              <div className="leading-none">
                <span className="block font-heading font-extrabold text-base sm:text-lg tracking-wider uppercase text-white">
                  {SITE_CONFIG.shortName}
                </span>
                <span className="hidden sm:block text-[10px] uppercase tracking-[0.14em] text-slate-300 mt-0.5">
                  Catálogo Mayorista
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Integrated Live SKU Search Bar (Desktop & Tablet) */}
          <div className="hidden md:block flex-1 max-w-md lg:max-w-lg relative">
            <form onSubmit={handleHeaderSearch} className="flex items-stretch h-10">
              <div className="relative flex-1 flex items-center bg-white rounded-l-[2px]">
                <input
                  type="text"
                  value={headerQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  placeholder='Buscar por código SKU (ej: PP 102, PP 138), producto o marca...'
                  aria-label="Buscar producto o código SKU"
                  className="w-full h-full pl-3 pr-8 text-[13px] text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
                {headerQuery && (
                  <button
                    type="button"
                    onClick={() => setHeaderQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                aria-label="Buscar"
                className="px-3.5 bg-terracotta hover:bg-terracotta-hover text-white rounded-r-[2px] flex items-center justify-center transition-colors shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Instant Search Results Dropdown */}
            {searchFocused && headerQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-300 rounded-[3px] shadow-xl z-50 text-slate-900 overflow-hidden">
                {liveMatches.length > 0 ? (
                  <>
                    <div className="px-3 py-1.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-[11px] font-semibold text-slate-600 uppercase">
                      <span>Coincidencias en catálogo</span>
                      <span className="font-mono text-[10px]">Enter para ver todos</span>
                    </div>
                    <ul className="divide-y divide-slate-200 max-h-80 overflow-y-auto">
                      {liveMatches.map(({ product, matchedVariant }) => {
                        const target = matchedVariant || product.variants[0];
                        return (
                          <li key={product.id}>
                            <button
                              type="button"
                              onMouseDown={() => handlePickSuggestion(product, matchedVariant)}
                              className="w-full px-3 py-2 flex items-center gap-3 hover:bg-petrol-50 transition-colors text-left"
                            >
                              <div className="w-10 h-10 bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-heading font-bold text-base leading-tight text-slate-900 truncate">
                                  {product.name}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate">
                                  {product.brand} · {product.category}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="block font-mono text-xs font-bold text-petrol bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-[2px]">
                                  {target.sku}
                                </span>
                                <span className="block text-[11px] font-semibold text-terracotta mt-0.5">
                                  {target.measure}
                                </span>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  <div className="px-4 py-4 text-xs text-slate-600 text-center">
                    Sin resultados para <strong>&quot;{headerQuery}&quot;</strong>. Probá con{' '}
                    <span className="font-mono font-bold text-petrol">PP 102</span> o{' '}
                    <span className="font-mono font-bold text-petrol">PP 138</span>.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Compact Nav Links + B2B Actions */}
          <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
            <nav className="hidden xl:flex items-center gap-0.5 mr-1" aria-label="Navegación principal">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 font-heading font-bold text-[15px] tracking-wider uppercase transition-colors ${
                      isActive
                        ? 'text-terracotta-light'
                        : 'text-slate-100 hover:text-terracotta-light'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <Link
              to="/quiero-ser-cliente"
              className="hidden sm:inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-hover text-white font-heading font-bold text-sm tracking-wider uppercase px-3.5 h-9 rounded-[2px] transition-colors"
            >
              QUIERO SER CLIENTE
            </Link>

            {isAuthenticated && client ? (
              <div className="flex items-center gap-1.5 bg-white/10 border border-white/25 rounded-[2px] px-2.5 h-9">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline text-xs font-semibold text-white max-w-[120px] truncate">
                  {client.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Cerrar sesión"
                  aria-label="Cerrar sesión"
                  className="p-0.5 text-slate-300 hover:text-white"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openLoginModal}
                className="inline-flex items-center justify-center border border-white/75 hover:bg-white/10 text-white font-heading font-bold text-sm tracking-wider uppercase px-3.5 h-9 rounded-[2px] transition-colors"
              >
                INGRESAR
              </button>
            )}
          </div>
        </div>

        {/* Compact Mobile Search Bar attached to Header */}
        <div className="md:hidden bg-petrol-dark px-3 py-2 border-t border-white/10">
          <form onSubmit={handleHeaderSearch} className="flex items-stretch h-9">
            <input
              type="text"
              value={headerQuery}
              onChange={(e) => setHeaderQuery(e.target.value)}
              placeholder='Buscar código SKU (ej: PP 138) o producto...'
              aria-label="Buscar producto o código SKU"
              className="flex-1 px-3 text-xs text-slate-900 bg-white rounded-l-[2px] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="px-3 bg-terracotta text-white rounded-r-[2px] flex items-center justify-center"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Slide Drawer */}
      {menuOpen && (
        <div
          className="xl:hidden fixed inset-0 z-50 bg-slate-900/55"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="bg-petrol text-white w-72 max-w-[85vw] h-full py-5 px-4 shadow-2xl flex flex-col justify-between border-r-2 border-terracotta"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/15">
                <span className="font-heading font-extrabold text-lg uppercase tracking-wider">
                  Menú Principal
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-1 text-slate-300 hover:text-white"
                  aria-label="Cerrar menú"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1">
                <NavLink
                  to="/"
                  end
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-[2px] font-heading font-bold text-base tracking-wider uppercase ${
                      isActive ? 'bg-white/15 text-terracotta-light' : 'text-white hover:bg-white/10'
                    }`
                  }
                >
                  INICIO
                </NavLink>
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-[2px] font-heading font-bold text-base tracking-wider uppercase ${
                        isActive ? 'bg-white/15 text-terracotta-light' : 'text-white hover:bg-white/10'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="pt-4 mt-4 border-t border-white/15 space-y-2">
                <Link
                  to="/quiero-ser-cliente"
                  onClick={() => setMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center bg-terracotta hover:bg-terracotta-hover text-white font-heading font-bold text-sm tracking-wider uppercase py-2.5 rounded-[2px]"
                >
                  QUIERO SER CLIENTE
                </Link>
                {!isAuthenticated && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      openLoginModal();
                    }}
                    className="w-full inline-flex items-center justify-center border border-white/60 text-white font-heading font-bold text-sm tracking-wider uppercase py-2 rounded-[2px] hover:bg-white/10"
                  >
                    INGRESAR
                  </button>
                )}
              </div>
            </div>

            <div className="text-[11px] text-slate-300 border-t border-white/15 pt-3">
              <p className="font-semibold text-white">{SITE_CONFIG.shortName}</p>
              <p className="mt-0.5">{SITE_CONFIG.location}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>

      <Footer />

      {/* Floating "Mi Lista de Pedido" Trigger (Industrial Rectangular Badge, clear of WhatsApp) */}
      <button
        type="button"
        onClick={openDrawer}
        aria-label="Abrir Mi Lista de Pedido"
        className="fixed bottom-[74px] left-3.5 md:left-auto md:bottom-[86px] md:right-5 z-40 inline-flex items-center gap-2 bg-petrol hover:bg-petrol-hover text-white px-3.5 py-2.5 rounded-[3px] shadow-lg border-l-4 border-terracotta transition-colors"
      >
        <div className="relative">
          <ClipboardList className="w-4 h-4" />
          {uniqueCount > 0 && (
            <span className="absolute -top-2 -right-2 min-w-[16px] h-[16px] px-1 bg-terracotta text-white font-mono text-[10px] font-bold rounded-[2px] flex items-center justify-center">
              {uniqueCount}
            </span>
          )}
        </div>
        <span className="font-heading font-bold text-sm uppercase tracking-wider">
          Mi Lista
        </span>
        {totalUnits > 0 && (
          <span className="hidden sm:inline font-mono text-[11px] bg-white/15 px-1.5 py-0.5 rounded-[2px]">
            {totalUnits} u.
          </span>
        )}
      </button>

      {/* Fixed Bottom Navigation Bar on Mobile */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-300 shadow-[0_-2px_10px_rgba(15,23,42,0.08)]"
        aria-label="Navegación móvil"
      >
        <div className="grid grid-cols-5 h-[60px]">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold uppercase tracking-tight ${
                isActive ? 'text-petrol border-t-2 border-terracotta' : 'text-slate-500'
              }`
            }
          >
            <Home className="w-4 h-4" />
            <span>Inicio</span>
          </NavLink>

          <NavLink
            to="/catalogo"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold uppercase tracking-tight ${
                isActive ? 'text-petrol border-t-2 border-terracotta' : 'text-slate-500'
              }`
            }
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Catálogo</span>
          </NavLink>

          <button
            type="button"
            onClick={openDrawer}
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold uppercase tracking-tight text-petrol relative"
          >
            <div className="relative">
              <ClipboardList className="w-4 h-4 text-terracotta" />
              {uniqueCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-0.5 bg-petrol text-white font-mono text-[9px] font-bold rounded-[2px] flex items-center justify-center">
                  {uniqueCount}
                </span>
              )}
            </div>
            <span>Lista</span>
          </button>

          <NavLink
            to="/quiero-ser-cliente"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold uppercase tracking-tight ${
                isActive ? 'text-terracotta border-t-2 border-terracotta' : 'text-slate-500'
              }`
            }
          >
            <UserPlus className="w-4 h-4" />
            <span>Alta B2B</span>
          </NavLink>

          <NavLink
            to="/contacto"
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold uppercase tracking-tight ${
                isActive ? 'text-petrol border-t-2 border-terracotta' : 'text-slate-500'
              }`
            }
          >
            <Phone className="w-4 h-4" />
            <span>Contacto</span>
          </NavLink>
        </div>
      </nav>

      {/* Modals & Drawers */}
      <OrderListDrawer />
      <ClientLoginModal />
    </div>
  );
};

export default ShopLayout;
