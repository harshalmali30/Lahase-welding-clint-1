const phoneNumbers = [
  { tel: "+919403385392", display: "+91 94033 85392" },
  { tel: "+919834145016", display: "+91 98341 45016" },
].map((phone) => ({
  ...phone,
  whatsappUrl: `https://wa.me/${phone.tel.replace(/\D/g, "")}`,
}));

export const contactDetails = {
  phoneNumbers,
  locationUrl: "https://www.google.com/maps/search/?api=1&query=HFJH%2BHF4%2C%20Pimpalgaon%20Hareshwar%2C%20Maharashtra%20424203",
};
