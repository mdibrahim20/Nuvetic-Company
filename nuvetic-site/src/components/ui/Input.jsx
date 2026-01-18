const Input = ({ label, type = "text", placeholder, value, onChange, disabled, ...props }) => (
  <div className="mb-4">
    {label && <label className="block text-sm font-medium text-slate-400 mb-2">{label}</label>}
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className="w-full bg-slate-950 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
      {...props}
    />
  </div>
);

export default Input;
