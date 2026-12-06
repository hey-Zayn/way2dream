type Office = { name: string; mapsUrl: string };

export const siteConfig: {
  name: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsappNumber: string;
  whatsappMessage: string;
  hours: string;
  offices: Office[];
} = {
  name: "Way2Dream",
  phone: "+92 300 1234567",
  phoneHref: "tel:+923001234567",
  email: "info@waytodreams.co.uk",
  whatsappNumber: "03111130129",
  whatsappMessage: "Hello Way2Dream, I would like help with my visa plans.",
  hours: "Monday to Saturday",
  offices: [],
} as const;

export function getWhatsAppHref(message = siteConfig.whatsappMessage) {
  const internationalNumber = siteConfig.whatsappNumber.startsWith("0")
    ? `92${siteConfig.whatsappNumber.slice(1)}`
    : siteConfig.whatsappNumber;

  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`;
}
