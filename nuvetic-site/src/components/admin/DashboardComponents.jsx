import { motion } from 'framer-motion';

/**
 * StatCard - Displays key metrics with animation
 */
export const StatCard = ({ icon: Icon, label, value, change, trend = 'up', delay = 0 }) => {
  const isPositive = trend === 'up';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 hover:bg-slate-900/80 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${
          isPositive 
            ? 'from-indigo-600 to-purple-600' 
            : 'from-slate-700 to-slate-600'
        } shadow-lg ${isPositive ? 'shadow-indigo-500/25' : 'shadow-slate-500/25'} group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {change && (
          <span className={`text-sm font-medium ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}>
            {isPositive ? '+' : ''}{change}%
          </span>
        )}
      </div>
      <div>
        <p className="text-3xl font-bold text-white mb-1">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
      </div>
    </motion.div>
  );
};

/**
 * DashboardCard - Generic card for dashboard content
 */
export const DashboardCard = ({ title, children, action, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 ${className}`}
    >
      {(title || action) && (
        <div className="flex items-center justify-between mb-6">
          {title && <h3 className="text-xl font-semibold text-white">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </motion.div>
  );
};

/**
 * ActivityItem - For displaying recent activities
 */
export const ActivityItem = ({ icon: Icon, title, description, time, iconColor = 'indigo' }) => {
  const colorMap = {
    indigo: 'from-indigo-600 to-purple-600 shadow-indigo-500/25',
    green: 'from-green-600 to-emerald-600 shadow-green-500/25',
    blue: 'from-blue-600 to-cyan-600 shadow-blue-500/25',
    orange: 'from-orange-600 to-red-600 shadow-orange-500/25',
  };

  return (
    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
      <div className={`p-2.5 rounded-lg bg-gradient-to-br ${colorMap[iconColor]} shadow-lg flex-shrink-0`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white mb-0.5">{title}</p>
        <p className="text-xs text-slate-400 truncate">{description}</p>
      </div>
      <span className="text-xs text-slate-500 whitespace-nowrap">{time}</span>
    </div>
  );
};

/**
 * ProgressBar - Animated progress indicator
 */
export const ProgressBar = ({ percentage, color = 'indigo', label, showPercentage = true }) => {
  const colorMap = {
    indigo: 'from-indigo-600 to-purple-600',
    green: 'from-green-600 to-emerald-600',
    blue: 'from-blue-600 to-cyan-600',
    orange: 'from-orange-600 to-red-600',
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-300">{label}</span>
          {showPercentage && <span className="text-slate-400">{percentage}%</span>}
        </div>
      )}
      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r ${colorMap[color]} rounded-full`}
        />
      </div>
    </div>
  );
};

/**
 * QuickActionButton - For dashboard quick actions
 */
export const QuickActionButton = ({ icon: Icon, label, onClick, color = 'indigo' }) => {
  const colorMap = {
    indigo: 'hover:from-indigo-600 hover:to-purple-600',
    green: 'hover:from-green-600 hover:to-emerald-600',
    blue: 'hover:from-blue-600 hover:to-cyan-600',
    orange: 'hover:from-orange-600 hover:to-red-600',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-3 p-6 bg-slate-900/50 border border-white/10 rounded-xl hover:bg-gradient-to-br ${colorMap[color]} hover:border-transparent transition-all duration-300 group`}
    >
      <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
        <Icon className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
      </div>
      <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
        {label}
      </span>
    </motion.button>
  );
};

/**
 * Badge - Status badge component
 */
export const Badge = ({ children, variant = 'default' }) => {
  const variants = {
    default: 'bg-slate-700 text-slate-300',
    success: 'bg-green-500/20 text-green-400 border border-green-500/50',
    warning: 'bg-orange-500/20 text-orange-400 border border-orange-500/50',
    error: 'bg-red-500/20 text-red-400 border border-red-500/50',
    info: 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/50',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

/**
 * TableRow - Reusable table row with hover effect
 */
export const TableRow = ({ children, onClick }) => {
  return (
    <tr 
      onClick={onClick}
      className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
    >
      {children}
    </tr>
  );
};

export const TableCell = ({ children, className = '' }) => {
  return (
    <td className={`px-6 py-4 text-sm ${className}`}>
      {children}
    </td>
  );
};

export const TableHeader = ({ children }) => {
  return (
    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
      {children}
    </th>
  );
};
