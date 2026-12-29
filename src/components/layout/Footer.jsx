import { ArrowUp } from "lucide-react";
import { SiGithub, SiGmail, SiWhatsapp } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { contact, emailLink, profile, whatsappLink } from "@/content/profile";
import { site } from "@/content/site";

const contactLinks = [
  { label: contact.email, href: emailLink, icon: SiGmail, color: "text-[#EA4335]" },
  { label: contact.whatsapp, href: whatsappLink, icon: SiWhatsapp, color: "text-[#25D366]", external: true },
  { label: "LinkedIn", href: contact.linkedin, icon: FaLinkedin, color: "text-[#0A66C2]", external: true },
  { label: "GitHub", href: contact.github, icon: SiGithub, color: "text-foreground", external: true },
];

const headingClass = "text-base font-semibold text-foreground mb-2";
const linkClass =
  "inline-flex items-center gap-3 py-2.5 md:py-1.5 text-[15px] text-foreground/70 hover:text-primary transition-colors duration-300";

const Footer = () => {
  const { footer } = site;

  return (
    <footer className="mt-8 sm:mt-12 px-4 border-t border-border bg-card/40 text-left">
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-8 md:gap-12 md:grid-cols-[2fr_1fr_1.4fr] py-10 sm:py-14">
          {/* Name and message */}
          <div>
            <p className="text-2xl font-bold text-foreground">{profile.name}</p>
            <p className="mt-1 text-base font-medium text-primary">{profile.title}</p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-foreground/70">{footer.message}</p>
          </div>

          {/* Section links */}
          <nav aria-label="Footer">
            <h2 className={headingClass}>{footer.linksTitle}</h2>
            <ul className="grid grid-cols-2 md:grid-cols-1">
              {footer.links.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className={linkClass}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact links */}
          <div>
            <h2 className={headingClass}>{footer.contactTitle}</h2>
            <ul>
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={linkClass}
                    {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <link.icon size={18} className={`shrink-0 ${link.color}`} aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border py-4">
          <p className="text-sm text-foreground/70">
            &copy; {new Date().getFullYear()} {profile.name}. {footer.copyright}
          </p>
          <a
            href="#hero"
            className="group inline-flex items-center gap-2 py-2.5 text-sm font-medium text-foreground/70 hover:text-primary transition-colors duration-300"
          >
            {footer.backToTop}
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform duration-300" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
