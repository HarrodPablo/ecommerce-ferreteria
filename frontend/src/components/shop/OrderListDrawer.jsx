import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ClipboardList,
  MessageCircle,
  Package,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import useCartStore from '../../store/cart.store';
import useClientAuthStore from '../../store/clientAuth.store';
import { buildOrderListWhatsAppLink } from '../../utils/whatsapp';

const OrderListDrawer = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalUnits,
  } = useCartStore();
  const { client, isAuthenticated } = useClientAuthStore();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isDrawerOpen, closeDrawer]);

  const handleSendWhatsApp = () => {
    if (items.length === 0) return;
    const url = buildOrderListWhatsAppLink(items, isAuthenticated ? client : null);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleClear = () => {
    clearCart();
    toast.success('Lista de pedido vaciada');
  };

  if (!isDrawerOpen) return null;

  const totalUnits = getTotalUnits();

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Mi Lista de Pedido">
      <div
        className="fixed inset-0 bg-slate-900/55"
        onClick={closeDrawer}
      />

      <aside className="relative w-full max-w-md bg-white shadow-2xl flex flex-col h-full z-10 border-l border-slate-300">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 bg-petrol text-white border-b-[3px] border-terracotta">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-terracotta-light" />
            <div>
              <h2 className="font-heading font-extrabold text-xl uppercase tracking-wide text-white leading-none">
                Mi Lista de Pedido
              </h2>
              <p className="font-mono text-[11px] text-slate-300 mt-0.5">
                {items.length} SKU(s) · {totalUnits} unidad(es)
              </p>
            </div>
          </div>

          <button
            onClick={closeDrawer}
            aria-label="Cerrar lista de pedido"
            className="p-1.5 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Logged-in client banner */}
        {isAuthenticated && client && (
          <div className="px-4 py-2 bg-petrol-50 border-b border-slate-200 flex items-center gap-2 text-xs text-petrol">
            <CheckCircle2 className="w-4 h-4 text-whatsapp shrink-0" />
            <span className="truncate">
              Cotizando como <strong>{client.name}</strong> ({client.accountCode})
            </span>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3.5 bg-[#F3F4F6] space-y-2.5">
          {items.length === 0 ? (
            <div className="bg-white border border-slate-300 rounded-[3px] flex flex-col items-center justify-center text-center px-6 py-12 mt-4">
              <ClipboardList className="w-10 h-10 text-slate-400 mb-3" />
              <h3 className="font-heading font-extrabold text-xl uppercase text-petrol mb-1">
                Tu lista está vacía
              </h3>
              <p className="text-xs text-slate-500 mb-5 max-w-xs">
                Elegí una medida en cualquier producto del catálogo y tocá <strong>+ Sumar</strong> para armar tu pedido por SKU.
              </p>
              <Link
                to="/catalogo"
                onClick={closeDrawer}
                className="btn-petrol font-heading text-sm uppercase tracking-wider"
              >
                Ir al Catálogo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.sku}
                className="bg-white border border-slate-300 rounded-[3px] p-3 flex gap-3 items-start"
              >
                <Link
                  to={`/producto/${item.slug}?sku=${encodeURIComponent(item.sku)}`}
                  onClick={closeDrawer}
                  className="w-14 h-14 bg-white border border-slate-200 flex items-center justify-center shrink-0 p-1"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Package className="w-5 h-5 text-slate-300" />
                  )}
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                        <span className="font-mono text-[11px] font-bold bg-petrol-50 text-petrol px-1.5 py-0.5 rounded-[2px] border border-petrol/20">
                          {item.sku}
                        </span>
                        <span className="text-[11px] font-bold text-terracotta bg-terracotta-50 px-1.5 py-0.5 rounded-[2px]">
                          {item.measure}
                        </span>
                      </div>
                      <Link
                        to={`/producto/${item.slug}?sku=${encodeURIComponent(item.sku)}`}
                        onClick={closeDrawer}
                        className="font-heading font-bold text-base uppercase text-slate-900 hover:text-petrol leading-tight line-clamp-1"
                      >
                        {item.productName}
                      </Link>
                      <p className="text-[11px] text-slate-500">{item.brand}</p>
                    </div>

                    <button
                      onClick={() => removeItem(item.sku)}
                      aria-label={`Quitar ${item.sku}`}
                      className="p-1 text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-200">
                    <span className="text-[11px] font-semibold uppercase text-slate-500">
                      Cantidad
                    </span>
                    <div className="inline-flex items-center rounded-[2px] border border-slate-300 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.sku, item.quantity - 1)}
                        aria-label="Restar cantidad"
                        className="p-1.5 text-slate-700 hover:bg-slate-200"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={9999}
                        value={item.quantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          if (!Number.isNaN(val) && val >= 1) {
                            updateQuantity(item.sku, val);
                          }
                        }}
                        aria-label={`Cantidad para ${item.sku}`}
                        className="w-12 text-center font-mono text-xs font-bold text-slate-900 bg-white py-1 border-x border-slate-300 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.sku, item.quantity + 1)}
                        aria-label="Sumar cantidad"
                        className="p-1.5 text-slate-700 hover:bg-slate-200"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-4 bg-white border-t border-slate-300 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-[2px] px-3 py-2">
              <span>Cotización directa sin checkout online</span>
              <button
                type="button"
                onClick={handleClear}
                className="text-red-600 hover:underline font-semibold ml-2 shrink-0"
              >
                Vaciar lista
              </button>
            </div>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full btn-whatsapp py-3 font-heading text-base uppercase tracking-wider"
            >
              <MessageCircle className="w-5 h-5" />
              Enviar lista por WhatsApp
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default OrderListDrawer;
