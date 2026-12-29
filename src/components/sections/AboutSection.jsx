import { about } from "@/content/about";
import { profile } from "@/content/profile";
import RichText from "@/components/ui/RichText";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 relative overflow-hidden">

      {/* Glow background */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">

        {/* Section Title */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold">
            {about.heading.text}{" "}
            <span className="text-primary italic">{about.heading.highlight}</span>
          </h2>
          <div className="mt-3 w-16 h-1 bg-primary/50 rounded-full mx-auto" />
        </div>

        {/* Main Row */}
        <div className="max-w-3xl mx-auto mb-12 sm:mb-20 text-center">
          <div className="space-y-2 mb-6 sm:mb-8">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest">{about.label}</p>
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
              {profile.title}
            </h3>
          </div>

          <div className="space-y-4 sm:space-y-5 text-left sm:text-center text-[15px] sm:text-base text-muted-foreground leading-relaxed">
            {about.paragraphs.map((text, i) => (
              <p key={i}>
                <RichText text={text} />
              </p>
            ))}
          </div>

          {/* Buttons */}
          {/* <div className="flex flex-wrap gap-3 pt-4 justify-center">
            <a href="#contact" className="cosmic-button">
              Get In Touch
            </a>
            <a
              href="Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-sm font-medium"
            >
              View Resume
            </a>
          </div> */}
        </div>

        {/* Expertise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {about.cards.map((card, i) => (
            <div
              key={i}
              className="group p-5 sm:p-6 text-left rounded-2xl bg-card border border-border shadow-sm hover:border-primary/40 hover:bg-card transition-all duration-300 hover:-translate-y-1"
            >
              <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 w-fit mb-4 transition-colors duration-300">
                <card.icon className="h-5 w-5 text-primary" />
              </div>
              <h4 className="font-bold text-base mb-2">{card.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
