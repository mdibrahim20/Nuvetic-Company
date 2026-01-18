# Nuvetic API Documentation

## Overview
Laravel-based REST API for the Nuvetic website CMS with MySQL database storage.

## Security Features
✅ **CORS Configuration** - Properly configured for frontend access  
✅ **Rate Limiting** - API throttling to prevent abuse  
✅ **Security Headers** - X-Frame-Options, CSP, HSTS, etc.  
✅ **Input Validation** - All requests validated  
✅ **Sanctum Ready** - Token-based authentication (future admin panel)  
✅ **SQL Injection Protection** - Eloquent ORM with prepared statements  

## Base URL
```
Development: http://localhost:8000/api
```

## Public API Endpoints

### Content Pages

#### Get All Pages
```http
GET /api/content
```
Returns all content pages (homepage, about, services, work, process, insights, contact, chatbot).

#### Get Specific Page
```http
GET /api/content/{pageKey}
```
**Example:** `GET /api/content/homepage`

### Site Settings

#### Get All Settings
```http
GET /api/settings
```
Returns all site settings (general, navbar, footer, integrations, email).

#### Get Specific Setting
```http
GET /api/settings/{settingKey}
```
**Example:** `GET /api/settings/navbar`

### Lead Submission (Contact Form)

#### Submit New Lead
```http
POST /api/leads
Content-Type: application/json

{
  "first_name": "Jane",
  "last_name": "Doe",
  "email": "jane@example.com",
  "company": "Acme Inc",
  "project_type": "Web App",
  "timeline": "2-4 weeks",
  "budget": "$25k - $50k",
  "goals": "Need a customer portal with authentication...",
  "tags": ["Web", "SaaS"]
}
```

**Validation Rules:**
- `first_name`: required, string, max 255 chars
- `last_name`: required, string, max 255 chars
- `email`: required, valid email, max 255 chars
- `company`: optional, string, max 255 chars
- `project_type`: optional, string
- `timeline`: optional, string
- `budget`: optional, string
- `goals`: optional, text
- `tags`: optional, array

---

## Admin API Endpoints
*Note: These endpoints should be protected with Sanctum authentication in production*

### Content Management

#### Create Content Page
```http
POST /api/admin/content
Content-Type: application/json

{
  "page_key": "new-page",
  "content": {
    "hero": {...},
    "sections": [...]
  }
}
```

#### Update Content Page
```http
PUT /api/admin/content/{pageKey}
Content-Type: application/json

{
  "content": {
    "hero": {...},
    "sections": [...]
  }
}
```

#### Delete Content Page
```http
DELETE /api/admin/content/{pageKey}
```

### Settings Management

#### Create Setting
```http
POST /api/admin/settings
Content-Type: application/json

{
  "setting_key": "new-setting",
  "value": {...}
}
```

#### Update Setting
```http
PUT /api/admin/settings/{settingKey}
Content-Type: application/json

{
  "value": {...}
}
```

#### Delete Setting
```http
DELETE /api/admin/settings/{settingKey}
```

### Leads Management

#### Get All Leads (with filters)
```http
GET /api/admin/leads?status=new&project_type=Web%20App&query=acme&sort=created_at&order=desc
```

**Query Parameters:**
- `status`: Filter by status (new, contacted, qualified, proposal, won, lost, all)
- `project_type`: Filter by project type
- `query`: Search in name, email, company, goals
- `sort`: Sort field (default: created_at)
- `order`: Sort order (asc, desc)

#### Get Single Lead
```http
GET /api/admin/leads/{id}
```

#### Update Lead
```http
PUT /api/admin/leads/{id}
Content-Type: application/json

{
  "status": "contacted",
  "notes": "Called and scheduled discovery call",
  "assignee": "Alex Chen"
}
```

#### Delete Lead
```http
DELETE /api/admin/leads/{id}
```

#### Bulk Update Lead Status
```http
POST /api/admin/leads/bulk-status
Content-Type: application/json

{
  "ids": [1, 2, 3],
  "status": "contacted"
}
```

---

## Response Formats

### Success Response
```json
{
  "id": 1,
  "page_key": "homepage",
  "content": {...},
  "created_at": "2026-01-07T10:00:00.000000Z",
  "updated_at": "2026-01-07T10:00:00.000000Z"
}
```

### Error Response
```json
{
  "error": "Page not found"
}
```

### Validation Error Response
```json
{
  "errors": {
    "email": ["The email field is required."],
    "first_name": ["The first name field is required."]
  }
}
```

---

## HTTP Status Codes
- `200` - Success
- `201` - Created
- `404` - Not Found
- `422` - Validation Error
- `429` - Too Many Requests (Rate Limited)
- `500` - Server Error

---

## Rate Limiting
Default: **60 requests per minute** per IP address

When rate limited, you'll receive a `429` status code with these headers:
```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 0
Retry-After: 45
```

---

## CORS Configuration
Allowed origins (development):
- `http://localhost:5173` (Vite)
- `http://localhost:3000` (React/Next.js alternative)
- `http://127.0.0.1:5173`
- `http://127.0.0.1:3000`

All HTTP methods are allowed for API routes.

---

## Database Schema

### content_pages
- `id` - Primary key
- `page_key` - Unique identifier (homepage, about, services, etc.)
- `content` - JSON blob with all page content
- `created_at`, `updated_at` - Timestamps

### site_settings
- `id` - Primary key
- `setting_key` - Unique identifier (general, navbar, footer, etc.)
- `value` - JSON blob with setting data
- `created_at`, `updated_at` - Timestamps

### leads
- `id` - Primary key
- `first_name`, `last_name`, `email` - Contact info
- `company`, `project_type`, `timeline`, `budget` - Project details
- `goals` - Text description
- `tags` - JSON array
- `notes` - Admin notes
- `assignee` - Team member assigned
- `status` - Enum (new, contacted, qualified, proposal, won, lost)
- `created_at`, `updated_at` - Timestamps

---

## Development Setup

### 1. Install Dependencies
```bash
composer install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and configure:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=nuvvetic_company
DB_USERNAME=root
DB_PASSWORD=

FRONTEND_URL=http://localhost:5173
SANCTUM_STATEFUL_DOMAINS=localhost:5173,localhost:3000
```

### 3. Generate App Key
```bash
php artisan key:generate
```

### 4. Run Migrations
```bash
php artisan migrate:fresh
```

### 5. Seed Database
```bash
php artisan db:seed
```

### 6. Start Development Server
```bash
php artisan serve
```

API will be available at: `http://localhost:8000/api`

---

## Testing API Endpoints

### Using cURL
```bash
# Get homepage content
curl http://localhost:8000/api/content/homepage

# Submit a lead
curl -X POST http://localhost:8000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"first_name":"John","last_name":"Doe","email":"john@test.com","company":"Test Co","project_type":"Web App","timeline":"2-4 weeks","budget":"$25k-$50k","goals":"Need a web application"}'
```

### Using JavaScript (from frontend)
```javascript
// Get content
const response = await fetch('http://localhost:8000/api/content/homepage');
const data = await response.json();

// Submit lead
const response = await fetch('http://localhost:8000/api/leads', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    first_name: 'Jane',
    last_name: 'Doe',
    email: 'jane@example.com',
    company: 'Acme Inc',
    project_type: 'Web App',
    timeline: '2-4 weeks',
    budget: '$25k-$50k',
    goals: 'Need a customer portal'
  })
});
```

---

## Security Best Practices

### For Production Deployment

1. **Enable HTTPS**
   - Update `.env`: `APP_URL=https://api.yourdomain.com`
   - Configure SSL certificate
   - HSTS headers will auto-enable

2. **Protect Admin Routes**
   ```php
   // In routes/api.php
   Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
       // ... admin routes
   });
   ```

3. **Update CORS for Production**
   ```php
   // config/cors.php
   'allowed_origins' => [
       'https://yourdomain.com',
   ],
   ```

4. **Environment Variables**
   - Set `APP_ENV=production`
   - Set `APP_DEBUG=false`
   - Use strong database credentials
   - Rotate `APP_KEY` regularly

5. **Rate Limiting**
   - Adjust in `bootstrap/app.php`
   - Consider different limits for public vs admin

6. **Database Security**
   - Use database user with minimal permissions
   - Enable MySQL slow query log
   - Regular backups

7. **Input Sanitization**
   - All inputs validated ✅ (already implemented)
   - Consider additional XSS protection for rich text

---

## Next Steps

1. **Add Authentication** - Implement Sanctum for admin panel
2. **Add Tests** - Unit and feature tests for all endpoints
3. **Add Logging** - Enhanced logging for security events
4. **Add Caching** - Redis caching for frequently accessed content
5. **Add Queue System** - For email notifications on lead submission
6. **API Documentation** - Consider adding Swagger/OpenAPI spec
7. **Monitoring** - Set up error tracking (Sentry, Bugsnag)

---

## Support

For issues or questions, contact the development team.
