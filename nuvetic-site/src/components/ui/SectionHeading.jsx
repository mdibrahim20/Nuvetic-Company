const SectionHeading = ({ badge, title, subtitle, align = 'center', className = '' }) => (
  <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'} max-w-4xl mx-auto ${className}`}>
    {badge && (
      <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-indigo-400 uppercase bg-indigo-500/10 rounded-full border border-indigo-500/20">
        {badge}
      </span>
    )}
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
      {title}
    </h2>
    <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
      {subtitle}
    </p>
  </div>
);

export default SectionHeading;
