import { SiGithub, SiGmail, SiWhatsapp } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { contact, emailLink, profile, whatsappLink } from "@/content/profile";
import profileImage from "@/assets/profile.webp";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center px-4 sm:px-6 pt-24 sm:pt-32 pb-12 sm:pb-16 border-b border-border"
    >
      <div className="container max-w-5xl mx-auto z-10">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">

          {/* Profile Image with Glow */}
          <div className="relative group shrink-0">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-primary/20 p-1 bg-background/50 backdrop-blur-sm shadow-[0_0_20px_rgba(139,92,246,0.2)]">
              <img
                src={profileImage}
                alt={profile.name}
                className="w-full h-full object-cover rounded-full"
              />
              <div className="absolute inset-0 rounded-full ring-2 ring-primary/40 ring-offset-2 ring-offset-transparent shadow-[0_0_30px_rgba(139,92,246,0.4)]" />
            </div>
          </div>

          {/* Details Section */}
          <div className="flex-1 text-center md:text-left space-y-3 md:space-y-2">
            <div className="space-y-0.5">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                {profile.name}
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-primary">
                {profile.title}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground/80 max-w-xl mx-auto md:mx-0 leading-relaxed md:leading-snug">
              {profile.intro}
            </p>

            {/* Languages */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs">
              <span className="text-muted-foreground font-medium mr-1">Languages:</span>
              {profile.languages.map((language) => (
                <span
                  key={language}
                  className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium"
                >
                  {language}
                </span>
              ))}
            </div>

            {/* Contact Chips */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2.5 sm:gap-3 pt-2">
              <a
                href={emailLink}
                className="flex items-center gap-1.5 px-3.5 md:px-3 py-3 md:py-1.5 rounded-full bg-secondary/50 border border-border hover:bg-primary/10 hover:border-primary transition-all duration-300 text-xs font-medium group"
              >
                <SiGmail size={14} className="text-[#EA4335] group-hover:scale-110 transition-transform" />
                <span>{contact.email}</span>
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 md:px-3 py-3 md:py-1.5 rounded-full bg-secondary/50 border border-border hover:bg-primary/10 hover:border-primary transition-all duration-300 text-xs font-medium group"
              >
                <SiWhatsapp size={14} className="text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>{contact.whatsapp}</span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 md:px-3 py-3 md:py-1.5 rounded-full bg-secondary/50 border border-border hover:bg-primary/10 hover:border-primary transition-all duration-300 text-xs font-medium group"
              >
                <SiGithub size={14} className="text-foreground group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 md:px-3 py-3 md:py-1.5 rounded-full bg-secondary/50 border border-border hover:bg-primary/10 hover:border-primary transition-all duration-300 text-xs font-medium group"
              >
                <FaLinkedin size={14} className="text-[#0A66C2] group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
