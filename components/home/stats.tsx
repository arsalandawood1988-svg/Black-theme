'use client';

import { useEffect, useRef, useState } from 'react';
import { Users, Heart, Award, Globe } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: 25000,
    suffix: '+',
    label: 'Active Profiles',
  },
  {
    icon: Heart,
    value: 8000,
    suffix: '+',
    label: 'Successful Matches',
  },
  {
    icon: Award,
    value: 15,
    suffix: '+',
    label: 'Years of Service',
  },
  {
    icon: Globe,
    value: 50,
    suffix: '+',
    label: 'Countries Served',
  },
];

function useCountUp(target: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(target * easeOut));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

export function Stats() {
  const stat1 = useCountUp(stats[0].value);
  const stat2 = useCountUp(stats[1].value);
  const stat3 = useCountUp(stats[2].value);
  const stat4 = useCountUp(stats[3].value);

  const counts = [stat1, stat2, stat3, stat4];

  return (
    <section className="py-12 bg-navy-700">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} ref={counts[index].ref} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold-500/20 mb-4">
                <stat.icon className="w-7 h-7 text-gold-400" />
              </div>
              <p className="text-4xl md:text-5xl font-display font-bold text-white mb-1">
                {counts[index].count.toLocaleString()}{stat.suffix}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
