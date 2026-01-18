# Admin Dashboard System

## Overview
This is a complete admin authentication and dashboard system for the Nuvetic website. The design follows the main site's theme with dark backgrounds, indigo/purple gradients, and glassmorphism effects.

## Features

### 🔐 Admin Login Page
- **Location:** `/src/pages/AdminLoginPage.jsx`
- Secure authentication form with email and password
- Animated background with ambient blobs
- Show/hide password toggle
- Demo credentials included for testing
- Responsive design with smooth animations

**Demo Credentials:**
- Email: `admin@nuvetic.com`
- Password: `admin123`

### 📊 Admin Dashboard
- **Location:** `/src/pages/AdminDashboardPage.jsx`
- Comprehensive dashboard with multiple widgets:
  - Stats cards (users, projects, views, conversion)
  - Recent activity feed
  - Project progress tracking
  - Performance metrics
  - Quick actions panel
  - Recent projects table
  - Chart placeholder for analytics

### 🎨 Dashboard Components
- **Location:** `/src/components/admin/DashboardComponents.jsx`
- Reusable components:
  - `StatCard` - Metric display with trends
  - `DashboardCard` - Container for dashboard sections
  - `ActivityItem` - Activity feed items
  - `ProgressBar` - Animated progress indicators
  - `QuickActionButton` - Action buttons
  - `Badge` - Status badges
  - `TableRow/TableCell/TableHeader` - Table components

### 🎯 Admin Layout
- **Location:** `/src/components/layout/AdminLayout.jsx`
- Sidebar navigation with collapsible menu
- Top header with search and notifications
- Mobile-responsive with drawer menu
- User profile section
- Logout functionality

## Navigation

### Accessing Admin Panel
To navigate to the admin panel from your main site:

```javascript
// Add a link in your Navbar or Footer
navigateTo(PAGES.ADMIN_LOGIN)
```

### Routes Added
```javascript
PAGES.ADMIN_LOGIN = 'admin-login'
PAGES.ADMIN_DASHBOARD = 'admin-dashboard'
```

## Design System

The admin panel uses your existing theme:
- **Background:** `slate-950` (dark)
- **Cards:** `slate-900/50` with backdrop blur
- **Primary Gradient:** `indigo-600` to `purple-600`
- **Borders:** `white/10` for subtle separation
- **Text:** White/slate color scheme
- **Animations:** Framer Motion for smooth transitions

## Usage

### 1. Navigate to Login
```javascript
setActivePage(PAGES.ADMIN_LOGIN)
```

### 2. Login with Demo Credentials
- Email: admin@nuvetic.com
- Password: admin123

### 3. Dashboard Navigation
The sidebar includes:
- Dashboard (overview)
- Users (user management - placeholder)
- Content (content management - placeholder)
- Settings (system settings - placeholder)

## Customization

### Adding Real Authentication
Replace the mock authentication in `AdminLoginPage.jsx`:

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setIsLoading(true);

  try {
    // Replace with your API call
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (response.ok) {
      const data = await response.json();
      // Store token, update state
      onLogin(data.token);
    } else {
      setError('Invalid credentials');
    }
  } catch (error) {
    setError('Login failed');
  } finally {
    setIsLoading(false);
  }
};
```

### Adding Chart Library
Install a chart library:
```bash
npm install recharts
# or
npm install chart.js react-chartjs-2
```

Then replace the placeholder in `AdminDashboardPage.jsx`.

### Adding More Dashboard Pages
1. Create new page component (e.g., `AdminUsersPage.jsx`)
2. Add route to `constants/routes.js`
3. Add menu item in `AdminLayout.jsx`
4. Update routing in `App.jsx`

## File Structure
```
src/
├── pages/
│   ├── AdminLoginPage.jsx       # Login page
│   └── AdminDashboardPage.jsx   # Main dashboard
├── components/
│   ├── layout/
│   │   └── AdminLayout.jsx      # Dashboard layout
│   └── admin/
│       └── DashboardComponents.jsx  # Reusable components
└── constants/
    └── routes.js                # Route constants
```

## Security Notes

⚠️ **Important:**
- Replace demo credentials with real authentication
- Implement JWT or session-based authentication
- Add role-based access control (RBAC)
- Secure API endpoints
- Add CSRF protection
- Implement rate limiting
- Use HTTPS in production

## Future Enhancements

- [ ] Real-time data updates with WebSockets
- [ ] Advanced analytics with charts
- [ ] User management CRUD operations
- [ ] Content management system
- [ ] Role-based permissions
- [ ] Activity logs
- [ ] Email notifications
- [ ] Export functionality (CSV, PDF)
- [ ] Dark/light theme toggle
- [ ] Multi-language support

## Support

For questions or issues, refer to the main project documentation or contact the development team.
