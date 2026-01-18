const Card = ({ children, className = '', hover = true }) => (
  <div className={`bg-slate-900/50 backdrop-blur-md border border-white/5 rounded-2xl p-8 ${hover ? 'hover:border-indigo-500/30 hover:bg-slate-900/80 hover:-translate-y-1' : ''} transition-all duration-300 ${className}`}>
    {children}
  </div>
);

export default Card;
