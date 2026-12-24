import React from 'react';
import {
  Search,
  Globe,
  Code2,
  Database,
  Layers,
  Smartphone,
  Video,
  Share2,
  TrendingUp,
  Palette,
  ShoppingBag,
  Cpu,
  Terminal,
  BarChart3,
  Cloud,
  GitBranch,
  MapPin,
  Figma,
} from 'lucide-react';

const rowOne = [
  { name: 'Google Ads', Icon: Search },
  { name: 'Meta Ads', Icon: Share2 },
  { name: 'React.js', Icon: Code2 },
  { name: 'Node.js', Icon: Terminal },
  { name: 'Python', Icon: Cpu },
  { name: 'Java', Icon: Layers },
  { name: 'MongoDB', Icon: Database },
  { name: 'Figma', Icon: Figma },
  { name: 'YouTube', Icon: Video },
];

const rowTwo = [
  { name: 'GA4', Icon: BarChart3 },
  { name: 'Google Maps', Icon: MapPin },
  { name: 'WordPress', Icon: Globe },
  { name: 'Shopify', Icon: ShoppingBag },
  { name: 'PostgreSQL', Icon: Database },
  { name: 'Mobile Apps', Icon: Smartphone },
  { name: 'Cloud', Icon: Cloud },
  { name: 'Git / CI', Icon: GitBranch },
  { name: 'Branding', Icon: Palette },
  { name: 'Growth', Icon: TrendingUp },
];

export const PlatformsMarquee: React.FC = () => {
  return (
    <section className="relative bg-[#F4F8FC] py-14 sm:py-20 md:py-24 border-y border-[#032249]/[0.08] overflow-hidden">
      <div className="text-center max-w-3xl mx-auto px-5 sm:px-6 mb-9 sm:mb-12 md:mb-14">
        <p className="text-sm sm:text-lg font-normal text-[#334B6B] mb-2">
          Whether you are starting out, growing steadily, or scaling operations,
        </p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-[38px] font-semibold text-[#032249] tracking-tight leading-tight">
          Platforms &amp; Technologies We Work With
        </h2>
      </div>

      <div className="space-y-5">
        <div className="yt-marquee-mask">
          <div className="yt-marquee-track yt-marquee-track--left">
            {[...rowOne, ...rowOne].map(({ name, Icon }, idx) => (
              <div key={`r1-${idx}`} className="yt-platform-bubble" aria-label={name}>
                <Icon className="w-6 h-6 text-[#0679CE]" strokeWidth={1.75} />
                <span className="text-[11px] font-semibold tracking-wide text-[#032249] text-center px-2 leading-tight">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="yt-marquee-mask">
          <div className="yt-marquee-track yt-marquee-track--right">
            {[...rowTwo, ...rowTwo].map(({ name, Icon }, idx) => (
              <div key={`r2-${idx}`} className="yt-platform-bubble" aria-label={name}>
                <Icon className="w-6 h-6 text-[#032249]" strokeWidth={1.75} />
                <span className="text-[11px] font-semibold tracking-wide text-[#032249] text-center px-2 leading-tight">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
