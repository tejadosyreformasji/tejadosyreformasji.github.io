export const business = {
  name: 'Tejados y Reformas J&I',
  shortName: 'J&I',
  location: 'Palencia, Palencia, España',
  serviceArea: 'Palencia y alrededores',
  phone: {
    display: '643 51 79 11',
    international: '+34 643 51 79 11',
    href: 'tel:+34643517911',
  },
  whatsapp: {
    number: '34617438780',
    display: '617 43 87 80',
    international: '+34 617 43 87 80',
    message: 'Hola, he visto vuestra página web y me gustaría solicitar información sobre un trabajo.',
  },
  // Teléfono comercial confirmado como contacto de WhatsApp (ver whatsapp.number).
  secondaryPhone: '617 438 780',
  legalName: 'TEJADOS Y REFORMAS JI SC',
  taxId: 'J88958814',
  email: null,
  address: null,
  hours: null,
  domain: null,
} as const;

export const whatsappUrl = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(business.whatsapp.message)}`;
