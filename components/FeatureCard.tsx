interface FeatureCardProps {
  badge: string;
  badgeTamil?: string;
  title: string;
  titleTamil?: string;
  description: string;
  icon: string;
}

export default function FeatureCard({
  badge,
  badgeTamil,
  title,
  titleTamil,
  description,
  icon,
}: FeatureCardProps) {
  return (
    <div className="group relative bg-[#fdfcf9] rounded-xl p-6 border border-[#e9dec9] shadow-sm hover:shadow-md hover:border-[#d4af37] transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#0a1128] text-[#d4af37] flex items-center justify-center text-xl shadow-inner group-hover:scale-105 transition-transform">
            {icon}
          </div>
          <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded bg-[#f3ede0] text-[#0a1128] border border-[#e9dec9]">
            {badge} {badgeTamil ? `• ${badgeTamil}` : ""}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#0a1128] tracking-tight group-hover:text-[#b79227] transition-colors">
          {title}
        </h3>
        {titleTamil && (
          <p className="text-xs font-medium text-[#8d6f1a] mb-2">{titleTamil}</p>
        )}

        <p className="text-sm text-[#0a1128]/75 leading-relaxed mt-2">
          {description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#f3ede0] flex items-center text-xs font-semibold text-[#0a1128] group-hover:text-[#b79227]">
        <span>Explore module</span>
        <svg
          className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
}

