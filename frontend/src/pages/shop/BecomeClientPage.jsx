import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  MessageCircle,
  Send,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { buildClientRequestWhatsAppLink } from '../../utils/whatsapp';
import SITE_CONFIG from '../../config/siteConfig';

const BUSINESS_TYPES = [
  'Ferretería',
  'Corralón de Materiales',
  'Casa de Sanitarios',
  'Plomero / Instalador',
  'Constructora / Obra',
  'Distribuidor / Mayorista',
  'Otro',
];

const ARGENTINE_PROVINCES = [
  'Tucumán',
  'Salta',
  'Jujuy',
  'Santiago del Estero',
  'Catamarca',
  'La Rioja',
  'Buenos Aires',
  'CABA',
  'Chaco',
  'Chubut',
  'Córdoba',
  'Corrientes',
  'Entre Ríos',
  'Formosa',
  'La Pampa',
  'Mendoza',
  'Misiones',
  'Neuquén',
  'Río Negro',
  'San Juan',
  'San Luis',
  'Santa Cruz',
  'Santa Fe',
  'Tierra del Fuego',
];

const clientRequestSchema = z.object({
  fullName: z.string().trim().min(3, 'Ingresá tu nombre y apellido'),
  businessName: z.string().trim().min(2, 'Ingresá el nombre del comercio'),
  businessType: z.string().min(1, 'Seleccioná un tipo de negocio'),
  email: z.string().trim().email('Ingresá un correo electrónico válido'),
  phone: z.string().trim().min(7, 'Ingresá un teléfono de contacto válido'),
  province: z.string().min(1, 'Seleccioná tu provincia'),
  locality: z.string().trim().min(2, 'Ingresá tu localidad'),
  cuit: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/\D/g, '').length === 11,
      'El CUIT debe tener 11 dígitos (ej: 30-71548920-4)'
    ),
  contactPreference: z.enum(['Correo electrónico', 'Teléfono / WhatsApp'], {
    message: 'Elegí cómo preferís que te contactemos',
  }),
  message: z.string().trim().max(1000, 'Máximo 1000 caracteres').optional(),
});

const BecomeClientPage = () => {
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(clientRequestSchema),
    defaultValues: {
      fullName: '',
      businessName: '',
      businessType: 'Ferretería',
      email: '',
      phone: '',
      province: 'Tucumán',
      locality: '',
      cuit: '',
      contactPreference: 'Teléfono / WhatsApp',
      message: '',
    },
  });

  const onSubmit = (data) => {
    setSubmittedData(data);
    toast.success('Solicitud enviada correctamente');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSubmittedData(null);
    reset();
  };

  if (submittedData) {
    const waFastTrackUrl = buildClientRequestWhatsAppLink(submittedData);

    return (
      <div className="bg-[#F3F4F6] min-h-screen py-8 px-3 sm:px-4">
        <div className="max-w-2xl mx-auto bg-white border border-slate-300 rounded-[3px] overflow-hidden">
          <div className="bg-petrol text-white px-6 py-6 border-b-[3px] border-terracotta flex items-center gap-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 shrink-0" />
            <div>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl uppercase text-white leading-tight">
                Solicitud de cuenta recibida
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                El administrador validará el CUIT de <strong>{submittedData.businessName}</strong> y te enviará tus credenciales de acceso.
              </p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="bg-[#F8FAFC] border border-slate-300 rounded-[2px] p-4 text-xs sm:text-sm space-y-2">
              <p className="font-heading font-bold text-sm uppercase text-petrol border-b border-slate-200 pb-1.5">
                Datos registrados
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                <p>
                  <span className="text-slate-500">Contacto:</span>{' '}
                  <strong>{submittedData.fullName}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Comercio:</span>{' '}
                  <strong>{submittedData.businessName}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Rubro:</span>{' '}
                  <strong>{submittedData.businessType}</strong>
                </p>
                <p>
                  <span className="text-slate-500">CUIT:</span>{' '}
                  <strong className="font-mono text-petrol">{submittedData.cuit}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Ubicación:</span>{' '}
                  <strong>
                    {submittedData.locality}, {submittedData.province}
                  </strong>
                </p>
                <p>
                  <span className="text-slate-500">Preferencia:</span>{' '}
                  <strong>{submittedData.contactPreference}</strong>
                </p>
              </div>
              {submittedData.message && (
                <p className="pt-2 border-t border-slate-200 text-slate-600">
                  <span className="text-slate-500">Mensaje:</span> {submittedData.message}
                </p>
              )}
            </div>

            <div className="bg-whatsapp-light/60 border border-whatsapp/40 rounded-[2px] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <p className="font-heading font-bold text-base uppercase text-slate-900">
                  ¿Querés acelerar el alta hoy mismo?
                </p>
                <p className="text-xs text-slate-600">
                  Reenviá esta ficha por WhatsApp directo al área comercial.
                </p>
              </div>
              <a
                href={waFastTrackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp font-heading text-sm uppercase tracking-wider shrink-0 w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4" />
                Acelerar por WhatsApp
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-petrol"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Enviar otra solicitud
              </button>

              <Link
                to="/catalogo"
                className="btn-petrol font-heading text-sm uppercase tracking-wider w-full sm:w-auto"
              >
                Volver al Catálogo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="border-b-2 border-petrol pb-3 mb-6">
          <p className="font-mono text-xs font-bold uppercase text-terracotta">
            SOLICITUD DE CUENTA MAYORISTA
          </p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase text-petrol">
            Quiero ser cliente
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Completá los datos de tu comercio para que el administrador verifique tu CUIT y te brinde acceso a la plataforma.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="lg:col-span-8 bg-white border border-slate-300 rounded-[3px] p-5 sm:p-6 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Nombre y Apellido *
                </label>
                <input
                  id="fullName"
                  type="text"
                  {...register('fullName')}
                  placeholder="Ej: Carlos Medina"
                  className={`w-full px-3 py-2 text-sm rounded-[2px] border outline-none ${
                    errors.fullName
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-slate-300 focus:border-petrol'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="businessName" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Nombre del Comercio *
                </label>
                <input
                  id="businessName"
                  type="text"
                  {...register('businessName')}
                  placeholder="Ej: Ferretería Norte S.R.L."
                  className={`w-full px-3 py-2 text-sm rounded-[2px] border outline-none ${
                    errors.businessName
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-slate-300 focus:border-petrol'
                  }`}
                />
                {errors.businessName && (
                  <p className="text-xs text-red-600 mt-1">{errors.businessName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="businessType" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Tipo de Negocio *
                </label>
                <select
                  id="businessType"
                  {...register('businessType')}
                  className="w-full px-3 py-2 text-sm rounded-[2px] border border-slate-300 bg-white focus:border-petrol outline-none"
                >
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cuit" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  CUIT *
                </label>
                <input
                  id="cuit"
                  type="text"
                  {...register('cuit')}
                  placeholder="30-71548920-4"
                  className={`w-full px-3 py-2 text-sm font-mono rounded-[2px] border outline-none ${
                    errors.cuit
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-slate-300 focus:border-petrol'
                  }`}
                />
                {errors.cuit && (
                  <p className="text-xs text-red-600 mt-1">{errors.cuit.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Correo Electrónico *
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="compras@tuferreteria.com.ar"
                  className={`w-full px-3 py-2 text-sm rounded-[2px] border outline-none ${
                    errors.email
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-slate-300 focus:border-petrol'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Teléfono *
                </label>
                <input
                  id="phone"
                  type="tel"
                  {...register('phone')}
                  placeholder="Ej: 381 555-1234"
                  className={`w-full px-3 py-2 text-sm rounded-[2px] border outline-none ${
                    errors.phone
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-slate-300 focus:border-petrol'
                  }`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="province" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Provincia *
                </label>
                <select
                  id="province"
                  {...register('province')}
                  className="w-full px-3 py-2 text-sm rounded-[2px] border border-slate-300 bg-white focus:border-petrol outline-none"
                >
                  {ARGENTINE_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="locality" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Localidad *
                </label>
                <input
                  id="locality"
                  type="text"
                  {...register('locality')}
                  placeholder="Ej: San Miguel de Tucumán"
                  className={`w-full px-3 py-2 text-sm rounded-[2px] border outline-none ${
                    errors.locality
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-slate-300 focus:border-petrol'
                  }`}
                />
                {errors.locality && (
                  <p className="text-xs text-red-600 mt-1">{errors.locality.message}</p>
                )}
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase text-slate-700 mb-2">
                Medio preferido de contacto *
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {['Teléfono / WhatsApp', 'Correo electrónico'].map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-[2px] border border-slate-300 bg-[#F8FAFC] hover:border-petrol cursor-pointer"
                  >
                    <input
                      type="radio"
                      value={option}
                      {...register('contactPreference')}
                      className="w-4 h-4 accent-petrol"
                    />
                    <span className="text-sm font-semibold text-slate-800">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Mensaje (opcional)
              </label>
              <textarea
                id="message"
                rows={4}
                {...register('message')}
                placeholder="Indicá líneas de interés, volumen habitual o horario de contacto..."
                className="w-full px-3 py-2 text-sm rounded-[2px] border border-slate-300 focus:border-petrol outline-none resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto btn-terracotta font-heading text-base uppercase tracking-wider px-7 py-3"
            >
              <Send className="w-4 h-4" />
              Enviar solicitud de alta
            </button>
          </form>

          {/* Info Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-petrol text-white border-b-4 border-terracotta rounded-[3px] p-5">
              <h2 className="font-heading font-extrabold text-xl uppercase text-white mb-2.5">
                Proceso de Habilitación
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Enviás tus datos comerciales y CUIT en esta ficha.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>El administrador valida tu comercio y da de alta la cuenta.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Recibís tus credenciales por el medio elegido para acceder desde INGRESAR.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-300 rounded-[3px] p-5 text-xs text-slate-600 space-y-1.5">
              <p className="font-heading font-extrabold text-base uppercase text-petrol">
                {SITE_CONFIG.shortName}
              </p>
              <p>{SITE_CONFIG.coverage}</p>
              <p className="text-slate-500">{SITE_CONFIG.schedule}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BecomeClientPage;
