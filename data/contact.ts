export const contactDetails = {
  email: "aldairgguer@gmail.com",
  phone: `+57 ${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "305 360 6634"}`,
  phoneDigits: `57${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "3053606634").replace(/\D/g, "")}`,
  linkedin: "https://www.linkedin.com/in/aldair-gutierrez-guerrero",
  linkedinLabel: "aldair-gutierrez-guerrero",
  github: "https://github.com/aldairg-dev",
  website: (process.env.NEXT_PUBLIC_SITE_URL || "https://aldairg.dev").replace(/\/$/, ""),
};
