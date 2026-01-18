# Homepage Content Management System (CMS)

## 🎉 Overview

Your Nuvetic website now has a complete dynamic content management system! All homepage content can be edited from the admin dashboard and is stored in localStorage (ready to migrate to Laravel backend later).

## 📂 File Structure

```
src/
├── utils/
│   └── homepageContent.js          # Content schema & localStorage API
├── pages/
│   ├── HomePage.jsx                # Main homepage (now uses dynamic content)
│   ├── HomePageDynamic.jsx         # Wrapper that loads dynamic content
│   ├── AdminHomepageContentPage.jsx # CMS editor interface
│   ├── AdminDashboardPage.jsx      # Admin dashboard
│   └── AdminLoginPage.jsx          # Admin login
└── components/
    ├── home/
    │   └── Hero.jsx                # Hero section (now dynamic)
    ├── layout/
    │   └── AdminLayout.jsx         # Admin layout with "Homepage Content" menu
    └── admin/
        └── DashboardComponents.jsx  # Reusable admin UI components
```

## 🚀 Features

### ✅ What's Dynamic Now

All of these sections can be edited from the admin panel:

1. **Hero Section**
   - Badge text and visibility
   - Heading (2 lines, gradient on line 2)
   - Description
   - Button texts
   - Trusted tech stack

2. **Companies / Trust Bar**
   - Company names and logos
   - Add/remove companies

3. **Services Section**
   - Service titles and descriptions
   - Technology tags
   - Icons (mapped dynamically)

4. **Quality Pillars**
   - Pillar names and scores
   - Descriptions

5. **Process Steps**
   - Step titles and descriptions
   - Meta information

6. **Featured Work / Case Studies**
   - Project titles and categories
   - Problems and outcomes
   - Technology tags

7. **Industries**
   - Industry names and descriptions

8. **FAQs**
   - Questions and answers
   - Add/remove FAQs

## 🔧 How To Use

### Access the CMS

1. **Login to Admin**
   - Scroll to footer → Click "Admin"
   - OR navigate directly to admin login
   - Login with: `admin@nuvetic.com` / `admin123`

2. **Navigate to Homepage Content**
   - Click "Homepage Content" in the sidebar
   - You'll see all editable sections

### Edit Content

1. **Select a Section**
   - Click any section from the left sidebar:
     - 🎯 Hero Section
     - 🏢 Trust Bar / Companies
     - ⚡ Services
     - 💎 Quality Pillars
     - 🔄 Process
     - 💼 Featured Work
     - 🏭 Industries
     - ❓ FAQs

2. **Make Changes**
   - Edit text fields directly
   - Add/remove items using + and × buttons
   - Toggle sections on/off

3. **Save Changes**
   - Click "Save Changes" button (top right)
   - Changes are immediately saved to localStorage
   - Refresh homepage to see updates

### Import/Export

- **Export**: Download current content as JSON file
- **Import**: Upload a JSON file to restore content
- **Reset**: Restore all content to defaults

## 💾 Data Storage

### Current: localStorage

Content is stored in browser's localStorage:
- Key: `nuvetic_homepage_content`
- Format: JSON
- Persists across browser sessions

### Future: Laravel Backend

The system is designed for easy Laravel migration:

```javascript
// src/utils/homepageContent.js

// Uncomment this section when Laravel backend is ready:
const API_BASE_URL = 'http://localhost:8000/api';

export const homepageContentAPI = {
  getContent: async () => {
    const response = await fetch(`${API_BASE_URL}/homepage/content`);
    return response.json();
  },

  updateContent: async (content) => {
    const response = await fetch(`${API_BASE_URL}/homepage/content`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(content)
    });
    return response.json();
  },

  // ... other methods
};
```

### Laravel Backend Implementation Guide

1. **Create Migration**

```php
// database/migrations/xxxx_create_homepage_content_table.php
public function up()
{
    Schema::create('homepage_content', function (Blueprint $table) {
        $table->id();
        $table->string('key')->unique();
        $table->json('content');
        $table->timestamps();
    });
}
```

2. **Create Model**

```php
// app/Models/HomepageContent.php
class HomepageContent extends Model
{
    protected $fillable = ['key', 'content'];
    protected $casts = ['content' => 'array'];
}
```

3. **Create Controller**

```php
// app/Http/Controllers/HomepageContentController.php
class HomepageContentController extends Controller
{
    public function show()
    {
        $content = HomepageContent::where('key', 'homepage')->first();
        return response()->json($content->content ?? []);
    }

    public function update(Request $request)
    {
        $content = HomepageContent::updateOrCreate(
            ['key' => 'homepage'],
            ['content' => $request->all()]
        );
        return response()->json($content->content);
    }

    public function updateSection(Request $request, $section)
    {
        $content = HomepageContent::where('key', 'homepage')->first();
        $data = $content->content;
        $data[$section] = $request->all();
        $content->update(['content' => $data]);
        return response()->json($content->content);
    }
}
```

4. **Create Routes**

```php
// routes/api.php
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/homepage/content', [HomepageContentController::class, 'show']);
    Route::put('/homepage/content', [HomepageContentController::class, 'update']);
    Route::put('/homepage/content/{section}', [HomepageContentController::class, 'updateSection']);
});
```

## 📝 Content Schema

The content follows this structure:

```javascript
{
  hero: {
    badge: { text: String, show: Boolean },
    heading: { line1: String, line2: String, gradient: Boolean },
    description: String,
    buttons: { primary: { text, show }, secondary: { text, show } },
    trustedStack: [String],
    dashboard: { enabled: Boolean, uptime: String, latency: Number }
  },
  companies: [{ name: String, logo: String }],
  services: {
    enabled: Boolean,
    heading: String,
    subheading: String,
    items: [{ id, icon, title, description, tags: [] }]
  },
  pillars: {
    enabled: Boolean,
    heading: String,
    items: [{ id, icon, title, score, description }]
  },
  process: {
    enabled: Boolean,
    heading: String,
    items: [{ id, title, description, meta }]
  },
  work: {
    enabled: Boolean,
    heading: String,
    subheading: String,
    items: [{ id, title, category, problem, outcome, tags: [] }]
  },
  industries: {
    enabled: Boolean,
    heading: String,
    items: [{ id, icon, title, description }]
  },
  faqs: {
    enabled: Boolean,
    heading: String,
    items: [{ id, question, answer }]
  }
}
```

## 🎨 Adding New Sections

To add a new editable section:

1. **Update Schema** (`src/utils/homepageContent.js`)
```javascript
export const DEFAULT_HOMEPAGE_CONTENT = {
  // ... existing sections
  newSection: {
    enabled: true,
    items: [
      { id: 'item1', title: 'Title', description: 'Desc' }
    ]
  }
};
```

2. **Create Editor Component** (`src/pages/AdminHomepageContentPage.jsx`)
```javascript
const NewSectionEditor = ({ content, updateField }) => (
  <DashboardCard title="New Section">
    {/* Add form fields here */}
  </DashboardCard>
);
```

3. **Add to Section List**
```javascript
const sections = [
  // ... existing sections
  { id: 'newSection', label: 'New Section', icon: '🆕' }
];
```

4. **Add Routing**
```javascript
{activeSection === 'newSection' && <NewSectionEditor content={content.newSection} updateField={updateField} />}
```

5. **Use in HomePage**
```javascript
const newSectionData = content.newSection.items;
```

## 🔒 Security Notes

### Current Setup (Development)
- localStorage is client-side only
- No authentication for API calls
- Demo credentials hardcoded

### For Production
When moving to Laravel:
- ✅ Use Laravel Sanctum for API authentication
- ✅ Validate all input server-side
- ✅ Add CSRF protection
- ✅ Implement role-based permissions
- ✅ Add audit logging for content changes
- ✅ Backup content regularly
- ✅ Version control for content changes

## 🛠️ Troubleshooting

### Content Not Updating?
1. Make sure you clicked "Save Changes"
2. Refresh the homepage
3. Check browser console for errors
4. Clear localStorage and reset to defaults

### Lost Content?
1. Export content regularly as backup
2. Use browser's localStorage inspector to view/edit directly
3. Reset to defaults if corrupted

### Icons Not Showing?
Icons are mapped by name in HomePage.jsx:
```javascript
const iconMap = {
  Globe, Smartphone, Cpu, Shield, Gauge, Layers,
  Workflow, Sparkles, CheckCircle2, Lock, Zap,
  Boxes, LineChart, Users
};
```
Make sure icon names in the editor match these exactly.

## 📊 API Functions

All available in `homepageContentAPI`:

```javascript
import { homepageContentAPI } from '../utils/homepageContent';

// Get all content
const content = homepageContentAPI.getContent();

// Update all content
homepageContentAPI.updateContent(newContent);

// Update specific section
homepageContentAPI.updateSection('hero', heroData);

// Reset to defaults
homepageContentAPI.resetToDefaults();

// Export as JSON file
homepageContentAPI.exportContent();

// Import from JSON
homepageContentAPI.importContent(jsonData);
```

## 🎯 Next Steps

1. **Test the CMS**
   - Edit each section
   - Verify changes appear on homepage
   - Test import/export

2. **Set Up Laravel Backend**
   - Follow Laravel implementation guide above
   - Update `homepageContent.js` to use API
   - Add authentication

3. **Add More Features**
   - Image upload for logos
   - Rich text editor for descriptions
   - Preview before save
   - Content versioning
   - Multi-language support

## 📚 Additional Resources

- [Admin Dashboard Guide](./ADMIN_DASHBOARD.md)
- Laravel Documentation: https://laravel.com/docs
- React State Management: https://react.dev

---

**Questions or Issues?**
Check the browser console for errors or review the code comments in `src/utils/homepageContent.js`.

Built with ❤️ for Nuvetic | January 2026
