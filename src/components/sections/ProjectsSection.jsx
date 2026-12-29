import { ArrowRight } from "lucide-react";
import { HiOutlineExternalLink } from "react-icons/hi";
import { SiGithub } from "react-icons/si";
import { contact } from "@/content/profile";
import { projects } from "@/content/projects";

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center">
          {projects.heading.text}{" "}
          <span className="text-primary italic">{projects.heading.highlight}</span>
        </h2>

        <p className="text-center text-muted-foreground mb-8 sm:mb-12 max-w-2xl mx-auto text-sm md:text-base">
          {projects.intro}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {projects.items.map((project, key) => (
            <div
              key={key}
              className="group relative rounded-3xl p-px bg-gradient-to-br from-border via-border to-border hover:from-primary/70 hover:via-primary/20 hover:to-primary/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_-12px_hsl(var(--primary)/0.35)]"
            >
              <div className="flex flex-col h-full rounded-[calc(1.5rem-1px)] bg-card overflow-hidden">
                {/* Image */}
                <div className="p-3 pb-0">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/60 bg-secondary">
                    <img
                      src={`${import.meta.env.BASE_URL}Projects/${project.image}`}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500" />

                    {project.featured && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-xs font-semibold shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground animate-pulse" />
                        {projects.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 sm:p-6 text-left">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-primary/10 text-primary border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-auto pt-5 grid grid-cols-2 gap-2.5">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-3 sm:py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 hover:shadow-[0_0_16px_hsl(var(--primary)/0.5)] transition-all duration-300"
                    >
                      <HiOutlineExternalLink size={16} />
                      {projects.demoLabel}
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-3 sm:py-2 rounded-xl border border-border bg-secondary/60 text-foreground text-sm font-semibold hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      <SiGithub size={15} />
                      {projects.codeLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-10 md:mt-12">
          <a
            target="_blank"
            className="cosmic-button mx-auto text-xs sm:text-sm md:text-base"
            href={contact.github}
          >
            {projects.githubButton} <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
