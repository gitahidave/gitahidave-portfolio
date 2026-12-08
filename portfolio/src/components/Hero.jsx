import { STATS } from '../data/portfolioData';
import daveImage from '../assets/images/Dave.jpg';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end pt-20 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full z-0">
        <img
          src={daveImage}
          alt="David"
          className="w-full h-full object-cover opacity-20 grayscale transition duration-700 hover:opacity-60 hover:grayscale-0"
          style={{
            maskImage: 'linear-gradient(to left, black 20%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to left, black 20%, transparent 100%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full px-8 pb-20 relative z-10">
        <div className="flex items-center gap-3 text-accent-dark text-[11px] uppercase tracking-[0.2em] mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-dark animate-pulse" />
          Available for work
        </div>

        <h1 className="font-bebas text-[clamp(60px,12vw,140px)] leading-[0.9] mb-8">
          SOFTWARE <br /> <span className="text-accent-dark">ENGINEER</span>
        </h1>

        <p className="max-w-md text-gray-400 text-lg leading-relaxed mb-12">
          Passionate about creating scalable web solutions and building
          high-performance applications.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/10 pt-10">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-4 ${
                index > 0 ? 'md:px-10' : ''
              } ${
                index < STATS.length - 1 ? 'md:border-r border-white/10' : ''
              }`}
            >
              <div className="font-bebas text-5xl text-accent">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}