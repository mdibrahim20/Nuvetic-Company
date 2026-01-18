// Quick Access Demo - Add this to your Footer or create a dedicated admin access link

import { Shield } from 'lucide-react';
import { PAGES } from '../constants/routes';

/**
 * AdminAccessButton
 * 
 * Add this component anywhere in your app to provide quick access to admin panel.
 * For production, you might want to hide this or protect it with authentication.
 * 
 * Usage in Footer:
 * <AdminAccessButton navigateTo={navigateTo} />
 */

const AdminAccessButton = ({ navigateTo }) => {
  return (
    <button
      onClick={() => navigateTo(PAGES.ADMIN_LOGIN)}
      className="group flex items-center gap-2 px-4 py-2 bg-slate-900/50 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 border border-white/10 hover:border-transparent rounded-lg transition-all duration-300"
      title="Admin Portal"
    >
      <Shield className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
      <span className="text-sm text-slate-400 group-hover:text-white transition-colors">
        Admin
      </span>
    </button>
  );
};

export default AdminAccessButton;

/**
 * ALTERNATIVE: Add to Navbar
 * 
 * In Navbar.jsx, add this to the desktop menu:
 * 
 * <button
 *   onClick={() => navigateTo(PAGES.ADMIN_LOGIN)}
 *   className="p-2 hover:bg-white/5 rounded-lg transition-colors"
 *   title="Admin Portal"
 * >
 *   <Shield className="w-5 h-5 text-slate-400 hover:text-white" />
 * </button>
 */

/**
 * KEYBOARD SHORTCUT: Add to App.jsx
 * 
 * Add this useEffect in App.jsx for quick admin access:
 * 
 * useEffect(() => {
 *   const handleKeyPress = (e) => {
 *     // Press Ctrl/Cmd + Shift + A to access admin
 *     if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
 *       e.preventDefault();
 *       setActivePage(PAGES.ADMIN_LOGIN);
 *     }
 *   };
 *   window.addEventListener('keydown', handleKeyPress);
 *   return () => window.removeEventListener('keydown', handleKeyPress);
 * }, []);
 */
