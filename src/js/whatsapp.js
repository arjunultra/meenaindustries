const WHATSAPP_NUMBER = "919843052486"; // country code + number, digits only

export function buildWhatsAppLink(productName) {
  const message = `Hi, I'd like to know the price and availability of ${productName}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
