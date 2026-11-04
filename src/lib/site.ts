export const site = {
  name: "Changala Properties",
  phoneDisplay: "+260 97 000 0000",
  phoneTel: "+260970000000",
  whatsapp: "https://wa.me/260970000000",
  office: "Sample office, Rhodes Park, Lusaka",
  hours: "Monday to Friday, 08:00 to 17:00. Saturday, 08:00 to 13:00.",
  commissionRate: 0.1,
  commissionLabel: "sample rate of 10%",
};

export function whatsappEnquiry(label: string): string {
  const text = `Hello, I would like to ask about ${label}.`;
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
