import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  CheckCircle2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import SITE_CONFIG from '../../config/siteConfig';
import {
  generateWhatsAppLink,
  buildContactMessageWhatsAppLink,
} from '../../utils/whatsapp';

const CONTACT_REASONS = [
  'Cotización / Consulta de stock',
  'Envíos a Tucumán y NOA',
  'Cuenta mayorista / Facturación',
  'Asesoramiento técnico de medidas',
  'Otra consulta',
];

const contactSchema = z.object({
  fullName: z.string().trim().min(3, 'Ingresá tu nombre y apellido'),
  email: z.string().trim().email('Ingresá un correo electrónico válido'),
  phone: z.string().trim().min(7, 'Ingresá un teléfono de contacto válido'),
  reason: z.string().min(1, 'Seleccioná un motivo de consulta'),
  message: z
    .string()
    .trim()
    .min(5, 'Escribí brevemente tu consulta (mínimo 5 caracteres)')
    .max(1000, 'Máximo 1000 caracteres'),
});

const ContactPage = () => {
  const [lastSentUrl, setLastSentUrl] = useState(null);

  const waLink = generateWhatsAppLink(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappDefaultMessage
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      reason: CONTACT_REASONS[0],
      message: '',
    },
  });

  const onSubmit = (data) => {
    const url = buildContactMessageWhatsAppLink(data);
    setLastSentUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success('Abriendo WhatsApp con tu consulta...');
    reset();
  };

  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <div className="max-w-[1360px] mx-auto px-3 sm:px-4 py-6 sm:py-8 space-y-6">
        <div className="border-b-2 border-petrol pb-3">
          <p className="font-mono text-xs font-bold uppercase text-terracotta">
            ATENCIÓN COMERCIAL MAYORISTA
          </p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl uppercase text-petrol">
            Contacto
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Envianos tu consulta comercial o técnica directamente por WhatsApp o escribinos por cualquiera de nuestros canales.
          </p>
        </div>

        {/* Main 2-Column Layout: Form (Left) + Direct Channels (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-slate-300 rounded-[3px] p-5 sm:p-6">
            <div className="border-b border-slate-200 pb-3 mb-5">
              <h2 className="font-heading font-extrabold text-2xl uppercase text-petrol">
                Envianos tu consulta
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Al enviar, se abrirá WhatsApp ({SITE_CONFIG.whatsappDisplay}) con el mensaje armado y listo para despachar.
              </p>
            </div>

            {lastSentUrl && (
              <div className="mb-5 bg-whatsapp-light/60 border border-whatsapp/40 rounded-[2px] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-whatsapp shrink-0" />
                  <span>
                    <strong>Consulta lista en WhatsApp.</strong> Si no se abrió la ventana automáticamente, usá este botón:
                  </span>
                </div>
                <a
                  href={lastSentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-whatsapp hover:underline shrink-0"
                >
                  Abrir WhatsApp →
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Nombre y apellido */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Nombre y apellido *
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    {...register('fullName')}
                    placeholder="Ej: Juan Pérez"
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

                {/* Correo electrónico */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register('email')}
                    placeholder="correo@tucomercio.com.ar"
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

                {/* Teléfono */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Teléfono *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="Ej: 381 624-0708"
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

                {/* Motivo de consulta */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-reason"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Motivo de consulta *
                  </label>
                  <select
                    id="contact-reason"
                    {...register('reason')}
                    className="w-full px-3 py-2 text-sm rounded-[2px] border border-slate-300 bg-white focus:border-petrol outline-none"
                  >
                    {CONTACT_REASONS.map((reason) => (
                      <option key={reason} value={reason}>
                        {reason}
                      </option>
                    ))}
                  </select>
                  {errors.reason && (
                    <p className="text-xs text-red-600 mt-1">{errors.reason.message}</p>
                  )}
                </div>

                {/* Mensaje */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase text-slate-700 mb-1"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    {...register('message')}
                    placeholder="Detallá los códigos SKU, medidas o la consulta que necesitás..."
                    className={`w-full px-3 py-2 text-sm rounded-[2px] border outline-none resize-y ${
                      errors.message
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-slate-300 focus:border-petrol'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto btn-whatsapp font-heading text-base uppercase tracking-wider px-7 py-3"
              >
                <Send className="w-4 h-4" />
                Enviar consulta
              </button>
            </form>
          </div>

          {/* Right Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-slate-300 hover:border-whatsapp rounded-[3px] p-4 flex items-start gap-3.5 transition-colors group"
              >
                <MessageCircle className="w-5 h-5 text-whatsapp shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <h2 className="font-heading font-extrabold text-lg uppercase text-petrol leading-tight">
                    WhatsApp Ventas
                  </h2>
                  <p className="font-mono text-sm font-bold text-whatsapp mt-0.5">
                    {SITE_CONFIG.whatsappDisplay}
                  </p>
                  <span className="text-xs font-semibold text-slate-500 group-hover:text-whatsapp inline-flex items-center gap-1 mt-1">
                    Iniciar chat directo <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="bg-white border border-slate-300 hover:border-petrol rounded-[3px] p-4 flex items-start gap-3.5 transition-colors group"
              >
                <Mail className="w-5 h-5 text-petrol shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <h2 className="font-heading font-extrabold text-lg uppercase text-petrol leading-tight">
                    Correo Electrónico
                  </h2>
                  <p className="text-sm font-semibold text-slate-700 break-all mt-0.5">
                    {SITE_CONFIG.email}
                  </p>
                </div>
              </a>

              <div className="bg-white border border-slate-300 rounded-[3px] p-4 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-terracotta shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading font-extrabold text-lg uppercase text-petrol leading-tight">
                    Ubicación y Envíos
                  </h2>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">
                    {SITE_CONFIG.location}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Tucumán, Salta, Jujuy, Santiago del Estero y Catamarca.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-300 rounded-[3px] p-4 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-petrol shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-heading font-extrabold text-lg uppercase text-petrol leading-tight">
                    Horarios de Atención
                  </h2>
                  <p className="text-sm text-slate-700 mt-0.5">
                    {SITE_CONFIG.schedule}
                  </p>
                </div>
              </div>
            </div>

            {/* Alta Mayorista Banner */}
            <div className="bg-petrol text-white border-b-4 border-terracotta rounded-[3px] p-5">
              <h2 className="font-heading font-extrabold text-xl uppercase text-white mb-1.5">
                ¿Querés ser cliente mayorista?
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 mb-4">
                Completá la ficha con el CUIT y rubro de tu comercio para que el administrador te brinde usuario y contraseña.
              </p>
              <Link
                to="/quiero-ser-cliente"
                className="btn-terracotta font-heading text-sm uppercase tracking-wider w-full"
              >
                Ir a Quiero ser cliente
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
