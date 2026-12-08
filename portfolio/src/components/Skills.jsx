import { SKILLS } from '../data/portfolioData';
import { usePortfolioCollection } from '../hooks/usePortfolioCollection';
import { useFadeUp } from '../hooks/useFadeUp';
import { getSafeWebUrl } from '../utils/getSafeWebUrl';

function SkillCard({ skill, index }) {
  const { ref: cardRef, className: fadeClass } = useFadeUp();
  const imageUrl = getSafeWebUrl(skill.image);

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${(index % 6) * 0.05}s` }}
      className={`${fadeClass} flex flex-col items-center justify-center p-8 bg-[#141414] border border-white/5 rounded-2xl hover:border-accent-dark/50 hover:bg-white/2 transition-all duration-300 group`}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={skill.name}
          className="mb-4 h-12 w-12 object-contain grayscale transition-all duration-500 group-hover:grayscale-0"
        />
      ) : (
        <span className="mb-4 flex h-12 w-12 items-center justify-center text-xs text-gray-500" aria-label={`${skill.name} image unavailable`}>
          N/A
        </span>
      )}
      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 group-hover:text-accent transition">
        {skill.name}
      </span>
    </div>
  );
}

export default function Skills() {
  const { ref: titleRef, className: titleFadeClass } = useFadeUp();
  const skills = usePortfolioCollection('skills', SKILLS);

  return (
    <section
      id="skills"
      className="py-32 px-8 border-t border-white/10 bg-[#141414]/30"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 text-accent-dark text-[10px] uppercase tracking-[0.3em] mb-4">
          STACK <span className="h-px w-10 bg-accent-dark/40" />
        </div>

        <h2 ref={titleRef} className={`font-bebas text-6xl mb-16 ${titleFadeClass}`}>
          PREMIUM TOOLS
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}