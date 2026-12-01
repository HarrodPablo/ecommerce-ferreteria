import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Building2, Lock, ArrowRight, UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import useClientAuthStore from '../../store/clientAuth.store';
import SITE_CONFIG from '../../config/siteConfig';

const ClientLoginModal = () => {
  const { isLoginModalOpen, closeLoginModal, loginDemo, loginWithIdentifier } =
    useClientAuthStore();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeLoginModal();
    };
    if (isLoginModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isLoginModalOpen, closeLoginModal]);

  if (!isLoginModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      toast.error('Completá tu CUIT o correo y contraseña');
      return;
    }
    loginWithIdentifier(identifier);
    toast.success('Sesión mayorista iniciada (Modo Demo)');
    setIdentifier('');
    setPassword('');
  };

  const handleDemoAccess = () => {
    loginDemo();
    toast.success(`Bienvenido/a, ${SITE_CONFIG.demoClient.name}`);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Ingreso de clientes"
    >
      <div
        className="fixed inset-0 bg-slate-900/60"
        onClick={closeLoginModal}
      />

      <div className="relative w-full max-w-md bg-white rounded-[3px] shadow-2xl border border-slate-300 overflow-hidden z-10">
        {/* Top bar */}
        <div className="bg-petrol px-5 py-4 text-white border-b-[3px] border-terracotta flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-terracotta-light">
              ACCESO COMERCIOS B2B
            </span>
            <h2 className="font-heading font-extrabold text-2xl uppercase text-white leading-tight">
              Ingresar a tu cuenta
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Exclusivo para clientes habilitados por el administrador.
            </p>
          </div>
          <button
            onClick={closeLoginModal}
            aria-label="Cerrar ventana de ingreso"
            className="p-1 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Quick Demo Button */}
          <div className="bg-petrol-50 border border-petrol/20 border-l-4 border-l-terracotta rounded-[2px] p-3.5">
            <div className="flex items-start gap-2.5">
              <UserCheck className="w-5 h-5 text-petrol shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-heading font-bold text-sm uppercase text-petrol">
                  Prueba rápida — Cliente Mayorista Demo
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Ingresá como <strong>{SITE_CONFIG.demoClient.name}</strong> ({SITE_CONFIG.demoClient.accountCode}).
                </p>
                <button
                  type="button"
                  onClick={handleDemoAccess}
                  className="mt-2.5 w-full btn-terracotta py-2 text-xs uppercase tracking-wider font-heading text-sm"
                >
                  Ingresar como Cliente Demo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="px-2.5 text-[11px] uppercase font-semibold text-slate-400">
              o con tus credenciales
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="login-identifier"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                CUIT o Correo electrónico
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="30-71548920-4 o correo@comercio.com"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-[2px] focus:outline-none focus:border-petrol"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Contraseña
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-[2px] focus:outline-none focus:border-petrol"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-petrol py-2.5 font-heading text-base uppercase tracking-wider"
            >
              Ingresar
            </button>
          </form>

          <div className="pt-3 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-600">
              ¿No tenés cuenta todavía?{' '}
              <Link
                to="/quiero-ser-cliente"
                onClick={closeLoginModal}
                className="font-bold text-terracotta hover:underline"
              >
                Solicitá tu alta aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientLoginModal;
