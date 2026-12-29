import { skills } from "@/content/skills";

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 px-4 relative bg-secondary/30"
    >
      <div className="container mx-auto max-w-6xl">

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 sm:mb-16 text-center">
          {skills.heading.text}{" "}
          <span className="text-primary italic">{skills.heading.highlight}</span>
        </h2>

        {/* Groups */}
        <div className="space-y-10 sm:space-y-14">
          {skills.groups.map((group, i) => (
            <div key={i} className="space-y-4 sm:space-y-6">

              {/* Group Title + Divider */}
              <div className="flex items-center gap-4">
                <h3 className="text-xl sm:text-2xl font-bold whitespace-nowrap">
                  {group.title}
                </h3>
                <div className="h-[2px] w-full bg-primary/20 rounded-full" />
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                {group.skills.map((skill, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-1.5 min-[360px]:gap-2 p-2 sm:p-3 rounded-xl
                    bg-card border border-border shadow-sm
                    hover:border-primary/40 hover:bg-card hover:shadow-md
                    transition-all duration-300 group hover:-translate-y-1 min-w-0"
                  >
                    <div className="p-1 min-[360px]:p-1.5 sm:p-2 rounded-lg bg-secondary group-hover:bg-primary/10 transition-colors duration-300 shrink-0">
                      <skill.icon className={`w-5 h-5 ${skill.color}`} />
                    </div>
                    <span className="text-left text-xs min-[360px]:text-sm font-semibold leading-tight break-words min-w-0">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;
