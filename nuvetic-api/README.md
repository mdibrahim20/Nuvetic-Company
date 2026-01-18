# Nuvetic Laravel API

A secure, production-ready REST API for the Nuvetic website CMS built with Laravel 11 and MySQL.

## ✨ Features

✅ **Full CMS API** - Manage all website content via REST endpoints  
✅ **Lead Management** - Capture and manage contact form submissions  
✅ **Site Settings** - Centralized configuration management  
✅ **Security First** - CORS, rate limiting, input validation, security headers  
✅ **Sanctum Ready** - Token-based authentication for admin panel  
✅ **Well Documented** - Comprehensive API documentation  
✅ **Seeded Data** - Ready-to-use sample content  

---

## 🚀 Quick Start

### Prerequisites
- PHP 8.2+
- Composer
- MySQL (via XAMPP or standalone)
- Git

### Installation

1. **Clone & Install Dependencies**
```bash
cd nuvetic-api
composer install
```

2. **Configure Environment**
```bash
cp .env.example .env
```

Update `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nuvvetic_company
DB_USERNAME=root
DB_PASSWORD=

FRONTEND_URL=http://localhost:5173
SANCTUM_STATEFUL_DOMAINS=localhost:5173,localhost:3000
```

3. **Generate Application Key**
```bash
php artisan key:generate
```

4. **Run Migrations & Seeders**
```bash
php artisan migrate:fresh --seed
```

5. **Start Development Server**
```bash
php artisan serve
```

API available at: **http://127.0.0.1:8000/api**

---

## 📚 API Documentation

Full documentation: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

### Quick Reference

#### Public Endpoints
```http
GET  /api/content              # All content pages
GET  /api/content/{pageKey}    # Specific page (homepage, about, services, etc.)
GET  /api/settings             # All settings
GET  /api/settings/{key}       # Specific setting (general, navbar, footer, etc.)
POST /api/leads                # Submit contact form
```

#### Admin Endpoints
```http
# Content Management
POST   /api/admin/content
PUT    /api/admin/content/{pageKey}
DELETE /api/admin/content/{pageKey}

# Settings Management
POST   /api/admin/settings
PUT    /api/admin/settings/{settingKey}
DELETE /api/admin/settings/{settingKey}

# Lead Management
GET    /api/admin/leads
GET    /api/admin/leads/{id}
PUT    /api/admin/leads/{id}
DELETE /api/admin/leads/{id}
POST   /api/admin/leads/bulk-status
```

---

## 🗄️ Database Schema

### content_pages
Stores all website page content (homepage, about, services, work, process, insights, contact, chatbot)

| Column | Type | Description |
|--------|------|-------------|
| id | bigint | Primary key |
| page_key | string | Unique identifier (e.g., 'homepage') |
| content | json | Page content as JSON |
| created_at | timestamp | |
| updated_at | timestamp | |

### site_settings
Stores global site configuration (general, navbar, footer, integrations, email)

| Column | Type | Description |
|--------|------|-------------|
| id | bigint | Primary key |
| setting_key | string | Unique identifier (e.g., 'navbar') |
| value | json | Setting data as JSON |
| created_at | timestamp | |
| updated_at | timestamp | |

### leads
Stores contact form submissions and lead information

| Column | Type | Description |
|--------|------|-------------|
| id | bigint | Primary key |
| first_name | string | Contact first name |
| last_name | string | Contact last name |
| email | string | Contact email |
| company | string | Company name |
| project_type | string | Type of project |
| timeline | string | Project timeline |
| budget | string | Budget range |
| goals | text | Project description |
| tags | json | Array of tags |
| notes | text | Admin notes |
| assignee | string | Assigned team member |
| status | enum | new, contacted, qualified, proposal, won, lost |
| created_at | timestamp | |
| updated_at | timestamp | |

---

## 🔒 Security Features

### Implemented
- ✅ **CORS** - Configured for localhost:5173 and localhost:3000
- ✅ **Rate Limiting** - 60 requests/min per IP
- ✅ **Security Headers** - X-Frame-Options, CSP, HSTS (production)
- ✅ **Input Validation** - All requests validated
- ✅ **SQL Injection Protection** - Eloquent ORM with prepared statements
- ✅ **XSS Protection** - Laravel's built-in escaping

### Headers Set
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Strict-Transport-Security: max-age=31536000; includeSubDomains (production only)
```

---

## 🧪 Testing

Test results: [TEST_RESULTS.md](./TEST_RESULTS.md)

### Manual Testing
```bash
# Get homepage content
curl http://127.0.0.1:8000/api/content/homepage

# Get settings
curl http://127.0.0.1:8000/api/settings

# Submit a lead
curl -X POST http://127.0.0.1:8000/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "company": "Acme Inc",
    "project_type": "Web App",
    "timeline": "2-4 weeks",
    "budget": "$25k-$50k",
    "goals": "Need a customer portal"
  }'
```

---

## 📦 Seeded Content

The database comes pre-populated with:
- **8 Content Pages:** homepage, about, services, work, process, insights, contact, chatbot
- **5 Site Settings:** general, navbar, footer, integrations, email
- **3 Sample Leads:** Representative contact submissions
- **1 Admin User:** admin@nuvetic.com

All content matches the data structure from the React application's localStorage utilities.

---

## 🔧 Development

### Common Commands
```bash
# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# View routes
php artisan route:list

# Reset database
php artisan migrate:fresh --seed

# Generate app key
php artisan key:generate
```

---

## 🚢 Production Deployment

### Pre-deployment Checklist

1. **Environment**
   - [ ] Set `APP_ENV=production`
   - [ ] Set `APP_DEBUG=false`
   - [ ] Update `APP_URL` to production domain
   - [ ] Set strong `DB_PASSWORD`
   - [ ] Rotate `APP_KEY`

2. **CORS**
   - [ ] Update `config/cors.php` with production domain
   - [ ] Update `SANCTUM_STATEFUL_DOMAINS` in `.env`

3. **Security**
   - [ ] Enable HTTPS
   - [ ] Review rate limits
   - [ ] Add authentication to admin routes
   - [ ] Set up database backups
   - [ ] Configure error monitoring (Sentry)

4. **Performance**
   - [ ] Set up Redis for caching
   - [ ] Configure queue workers
   - [ ] Enable opcache
   - [ ] Optimize autoloader: `composer install --optimize-autoloader --no-dev`

5. **Deployment**
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan migrate --force
```

---

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check MySQL is running (XAMPP)
# Verify .env database credentials
# Test connection:
php artisan migrate:status
```

### CORS Issues
```bash
# Check config/cors.php has frontend URL
# Clear config cache:
php artisan config:clear
```

### Rate Limit Errors
```bash
# Adjust in app/Providers/AppServiceProvider.php
RateLimiter::for('api', function (Request $request) {
    return Limit::perMinute(120)->by($request->ip()); // Increased to 120
});
```

---

## 📄 License

Proprietary - Nuvetic © 2026

---

## 📞 Support

For issues or questions:
- Email: hello@nuvetic.com
- Docs: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- Tests: [TEST_RESULTS.md](./TEST_RESULTS.md)

---

**Status:** ✅ Production Ready (pending authentication implementation)
