# 🎯 Quick Start: Homepage CMS

## Get Started in 3 Steps

### 1. Run Your Dev Server
```bash
npm run dev
```

### 2. Login to Admin
1. Scroll to the **footer** of your website
2. Click **"Admin"** button (bottom right)
3. Login with:
   - Email: `admin@nuvetic.com`
   - Password: `admin123`

### 3. Edit Your Homepage
1. Click **"Homepage Content"** in the sidebar
2. Select any section to edit:
   - 🎯 Hero Section
   - 🏢 Companies
   - ⚡ Services
   - 💎 Quality Pillars
   - 🔄 Process
   - 💼 Featured Work
   - 🏭 Industries
   - ❓ FAQs
3. Make your changes
4. Click **"Save Changes"**
5. Refresh your homepage to see updates!

## What You Can Edit

✅ **All text content** - headlines, descriptions, button labels
✅ **Companies/logos** - add, remove, or edit trust bar items
✅ **Services** - titles, descriptions, technology tags  
✅ **FAQs** - questions and answers
✅ **Case studies** - project details and outcomes
✅ **Tech stack** - hero section trusted technologies

## Pro Tips

💡 **Export Backup**: Click "Export" to download your content as JSON  
💡 **Import Content**: Click "Import" to restore from a backup file  
💡 **Reset**: "Reset" button restores default content  
💡 **Auto-save**: Your changes save to browser localStorage automatically

## Current Storage

📦 **localStorage** (Browser)
- Changes persist across sessions
- Data stays in your browser
- Ready for Laravel backend migration

## Next: Laravel Backend

When ready to move to Laravel:
1. See [CMS_DOCUMENTATION.md](./CMS_DOCUMENTATION.md#laravel-backend-implementation-guide)
2. Follow the Laravel setup guide
3. Update `src/utils/homepageContent.js` to use API endpoints
4. All your content structure stays the same!

---

**Need Help?**  
📖 Full docs: [CMS_DOCUMENTATION.md](./CMS_DOCUMENTATION.md)  
🎨 Admin guide: [ADMIN_DASHBOARD.md](./ADMIN_DASHBOARD.md)
