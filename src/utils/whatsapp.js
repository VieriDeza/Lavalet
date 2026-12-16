import { siteConfig } from '../config/site.js';

// Abre el chat sin pantalla intermedia: app en el telefono, WhatsApp Web en computadora.
export function whatsappUrl(message) {
  const number = siteConfig.contact.whatsappNumber;
  const text = encodeURIComponent(message.normalize('NFC'));
  return `https://wa.me/${number}?text=${text}`;
}
