export const researchPhone = '2349050035785';

export const writerPhones = {
  general: '+2349095368912',
  technical: '+2347017914818',
  humanities: '+2348148160322',
};

export function whatsappLink(message, phone = researchPhone) {
  const destination = phone.replace(/\D/g, '');
  return `https://wa.me/${destination}?text=${encodeURIComponent(message)}`;
}
