import SITE_CONFIG from '../config/siteConfig';

export const generateWhatsAppLink = (number, message) => {
  const cleanNumber = (number || SITE_CONFIG.whatsappNumber).replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
};

export const buildProductConsultaLink = ({ productName, measure, sku, client }) => {
  const clientHeader = client
    ? `[Cliente: ${client.name} — CUIT ${client.cuit}]\n`
    : '';
  const message = `${clientHeader}Hola! Consulto precio y stock de: ${productName} ${measure} (Cód: ${sku})`;
  return generateWhatsAppLink(SITE_CONFIG.whatsappNumber, message);
};

export const buildOrderListWhatsAppLink = (items, client = null) => {
  const lines = [];
  lines.push('Hola! Les envío mi lista de pedido para cotizar precio y stock:');
  if (client) {
    lines.push(`*Cliente:* ${client.name} (${client.accountCode}) — CUIT: ${client.cuit}`);
  }
  lines.push('');
  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. *[${item.sku}]* ${item.productName} — Medida: ${item.measure} (${item.brand}) x *${item.quantity} u.*`
    );
  });
  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
  lines.push('');
  lines.push(`*Total:* ${items.length} código(s) / ${totalUnits} unidad(es)`);
  lines.push('Quedo atento/a a la cotización. ¡Muchas gracias!');

  return generateWhatsAppLink(SITE_CONFIG.whatsappNumber, lines.join('\n'));
};

export const buildClientRequestWhatsAppLink = (formData) => {
  const lines = [
    'Hola! Acabo de enviar mi solicitud de *Alta de Cuenta Mayorista* desde el catálogo digital:',
    '',
    `*Nombre y Apellido:* ${formData.fullName}`,
    `*Comercio:* ${formData.businessName}`,
    `*Tipo de Negocio:* ${formData.businessType}`,
    `*CUIT:* ${formData.cuit}`,
    `*Ubicación:* ${formData.locality}, ${formData.province}`,
    `*Correo:* ${formData.email}`,
    `*Teléfono:* ${formData.phone}`,
    `*Contacto preferido:* ${formData.contactPreference}`,
  ];
  if (formData.message?.trim()) {
    lines.push(`*Mensaje:* ${formData.message.trim()}`);
  }
  return generateWhatsAppLink(SITE_CONFIG.whatsappNumber, lines.join('\n'));
};

export const buildContactMessageWhatsAppLink = (formData) => {
  const lines = [
    'Hola! Envío una *consulta desde la sección Contacto* del catálogo digital:',
    '',
    `*Nombre y Apellido:* ${formData.fullName}`,
    `*Correo Electrónico:* ${formData.email}`,
    `*Teléfono:* ${formData.phone}`,
    `*Motivo de consulta:* ${formData.reason}`,
    `*Mensaje:* ${formData.message}`,
  ];
  return generateWhatsAppLink(SITE_CONFIG.whatsappNumber, lines.join('\n'));
};
