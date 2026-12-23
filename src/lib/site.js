// Where contact, enrolment and mentor requests are sent.
// Set NEXT_PUBLIC_CONTACT_EMAIL to change it without touching code.
export const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "mentors@evolve.com";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About", href: "/about" },
];
