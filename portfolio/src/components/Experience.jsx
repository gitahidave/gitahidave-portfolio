import { EXPERIENCES } from '../data/portfolioData';
import { usePortfolioCollection } from '../hooks/usePortfolioCollection';
import { useFadeUp } from '../hooks/useFadeUp';

function ExperienceRow({ item, index }) {
  const { ref: rowRef, className: fadeClass } = useFadeUp();

  return (
    <div
      ref={rowRef}
      style={{ transitionDelay: `${index * 0.1}s` }}
      className={`${fadeClass} grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-20 py-12 border-b border-white/5 hover:bg-white/1 transition-colors duration-500 group`}
    >
      <div className="text-sm uppercase tracking-widest text-gray-500 pt-2 group-hover:text-accent-dark transition">
        {item.period}
      </div>
      <div className="max-w-2xl">
        <h3 className="font-serif-display text-3xl mb-4 group-hover:text-white transition">
          {item.role}
        </h3>
        <p
          className={`text-gray-400 leading-relaxed ${
            item.highlights?.length > 0 ? 'mb-6' : ''
          }`}
        >
          {item.description}
        </p>
        {item.highlights?.length > 0 && (
          <ul className="space-y-3 text-sm text-gray-500">
            {item.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="text-accent-dark">→</span>
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref: titleRef, className: titleFadeClass } = useFadeUp();
  const experiences = usePortfolioCollection('experience', EXPERIENCES);

  return (
    <section id="experience" className="py-32 px-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 text-accent-dark text-[10px] uppercase tracking-[0.3em] mb-4">
          CAREER <span className="h-px w-10 bg-accent-dark/40" />
        </div>

        <h2 ref={titleRef} className={`font-bebas text-6xl mb-16 ${titleFadeClass}`}>
          PROFESSIONAL JOURNEY
        </h2>

        <div className="flex flex-col">
          {experiences.map((item, index) => (
            <ExperienceRow key={item._id || item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}