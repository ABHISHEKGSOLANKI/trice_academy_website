import { Facebook, Instagram, Mail, MapPin, Phone, Send, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";

const quickLinks = [
  { label: "Courses", to: "/courses" },
  { label: "Book a Demo", to: "/contact?intent=demo" },
  { label: "Talk to Counsellor", to: "/contact" },
  { label: "About Trice", to: "/about" },
];

const socials = [
  { icon: Mail, href: "mailto:tricex.org@zohomail.in", label: "Email" },
  { icon: Youtube, href: "https://www.youtube.com/@tricex_org", label: "YouTube" },
  { icon: Send, href: "https://t.me/tricex_org", label: "Telegram" },
  { icon: Instagram, href: "https://www.instagram.com/j/AbYVpxk5xqUBmPHr/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/tricex.org", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-14 text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-300">Trice Academy</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight">
              Career-focused coaching built for discipline, clarity, and results.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
              Trice combines classroom depth, live teaching, recorded support, test analysis, and structured mentoring
              so students can prepare consistently for competitive exams.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map((social) => {
                const IconComponent = social.icon;

                return (
                  <a
                    key={social.label}
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-slate-200 transition hover:border-teal-300 hover:text-teal-300"
                    href={social.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick links</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link className="transition hover:text-teal-300" to={link.to}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 text-sm text-slate-300">
            <h3 className="text-lg font-semibold text-white">Visit or connect</h3>
            <p className="inline-flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-teal-300" size={18} />
              <span>#376, 3rd Floor, 15th Main, MC Layout, Vijayanagar, Bengaluru, Karnataka 560040</span>
            </p>
            <p className="inline-flex items-center gap-3 mr-2">
              <Phone className="shrink-0 text-teal-300" size={18} />
              <a className="transition hover:text-teal-300" href="tel:+919743454140">
                +91 97434 54140
              </a>
            </p>
            <p className="inline-flex items-center gap-3">
              <Mail className="shrink-0 text-teal-300" size={18} />
              <a className="transition hover:text-teal-300" href="mailto:tricex.org@zohomail.in">
                tricex.org@zohomail.in
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Trice Academy. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
