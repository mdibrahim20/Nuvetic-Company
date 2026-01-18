# CI/CD Deployment Guide

This guide explains how to set up automated deployment for both the React site and Laravel API using GitHub Actions.

## Architecture

- **Main Domain** (`yourdomain.com`): React application
- **Subdomain** (`api.yourdomain.com`): Laravel API

## Prerequisites

1. GitHub repository for your code
2. Shared hosting with FTP/SFTP access
3. Two separate hosting locations configured:
   - Main domain pointing to React build files
   - Subdomain pointing to Laravel API

## Setup Instructions

### Step 1: Configure Vite for Production

Update `nuvetic-site/vite.config.js` to use your API subdomain:

```javascript
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build'
  },
  define: {
    'process.env.VITE_API_URL': JSON.stringify('https://api.yourdomain.com')
  }
});
```

### Step 2: Add GitHub Secrets

Go to your GitHub repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

#### For React Site (Main Domain):
- `FTP_SERVER`: Your FTP server address (e.g., `ftp.yourdomain.com`)
- `FTP_USERNAME`: Your FTP username
- `FTP_PASSWORD`: Your FTP password

#### For Laravel API (Subdomain):
- `FTP_SERVER_API`: Your FTP server address for subdomain
- `FTP_USERNAME_API`: Your FTP username for subdomain
- `FTP_PASSWORD_API`: Your FTP password for subdomain

### Step 3: Configure Server Paths

Update the workflow files if needed:

#### React Site (`nuvetic-site/.github/workflows/deploy-site.yml`):
```yaml
server-dir: /public_html/  # Change to your main domain path
```

#### Laravel API (`nuvetic-api/.github/workflows/deploy-api.yml`):
```yaml
server-dir: /public_html/  # Change to your subdomain path
```

Common paths:
- Main domain: `/public_html/` or `/htdocs/`
- Subdomain: `/public_html/api/` or `/subdomains/api/public_html/`

### Step 4: Laravel API Configuration on Server

After first deployment, you need to manually configure Laravel on your shared hosting:

1. **Upload/Create `.env` file** in the API root:
```env
APP_NAME="Nuvetic API"
APP_ENV=production
APP_KEY=base64:YOUR_APP_KEY_HERE
APP_DEBUG=false
APP_URL=https://api.yourdomain.com

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password

SANCTUM_STATEFUL_DOMAINS=yourdomain.com,api.yourdomain.com
SESSION_DOMAIN=.yourdomain.com

CORS_ALLOWED_ORIGINS=https://yourdomain.com
```

2. **Generate Application Key** (via cPanel Terminal or SSH):
```bash
php artisan key:generate
```

3. **Set File Permissions** (via FTP or File Manager):
   - `storage/` → 755 or 775
   - `bootstrap/cache/` → 755 or 775

4. **Run Migrations** (first time only):
```bash
php artisan migrate --force
php artisan db:seed --force
```

5. **Configure Document Root**:
   - Point subdomain to `/path/to/api/public` folder (not the root)
   - Check cPanel → Domains → Manage → Document Root

### Step 5: React Site Configuration

Update `nuvetic-site/src/services/api.js` (or wherever API URL is configured):

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://api.yourdomain.com';
```

Create `nuvetic-site/.env.production`:
```env
VITE_API_URL=https://api.yourdomain.com
```

### Step 6: Deploy

Deployments happen automatically when you push to the `main` branch:

```bash
git add .
git commit -m "Deploy to production"
git push origin main
```

Or trigger manually from GitHub:
1. Go to **Actions** tab
2. Select the workflow
3. Click **Run workflow**

## Workflow Triggers

Both workflows run on:
- **Push to main branch**: Automatic deployment
- **Manual trigger**: Via GitHub Actions tab

## Monitoring Deployments

1. Go to your repository on GitHub
2. Click **Actions** tab
3. View running/completed workflows
4. Click on any workflow run to see detailed logs

## Troubleshooting

### React Site Issues

**Problem**: Routes show 404 errors
- **Solution**: Ensure `.htaccess` is in the web root
- Check if mod_rewrite is enabled on your hosting

**Problem**: API calls fail
- **Solution**: Check CORS configuration in Laravel
- Verify API URL in `.env.production`

### Laravel API Issues

**Problem**: 500 Internal Server Error
- **Solution**: Check `storage/logs/laravel.log`
- Verify file permissions (755 for directories, 644 for files)
- Ensure `.env` file exists with correct values

**Problem**: Database connection fails
- **Solution**: Verify database credentials in `.env`
- Check if database host is `localhost` or specific IP
- Ensure database user has proper permissions

**Problem**: APP_KEY error
- **Solution**: Run `php artisan key:generate` on server
- Copy the key to `.env` file

### FTP Deployment Issues

**Problem**: FTP connection timeout
- **Solution**: Check FTP credentials in GitHub Secrets
- Try passive mode by adding to workflow:
  ```yaml
  protocol: ftps  # or ftp, ftps
  ```

**Problem**: Files not uploading
- **Solution**: Check `server-dir` path is correct
- Verify FTP user has write permissions

## Alternative: SFTP Deployment

If your hosting supports SFTP, you can use it for more security:

```yaml
- name: Deploy via SFTP
  uses: wlixcc/SFTP-Deploy-Action@v1.2.4
  with:
    server: ${{ secrets.SFTP_SERVER }}
    username: ${{ secrets.SFTP_USERNAME }}
    password: ${{ secrets.SFTP_PASSWORD }}
    local_path: './build/*'
    remote_path: '/public_html/'
```

## Production Checklist

Before going live:

### React Site:
- [ ] Update API URL in `.env.production`
- [ ] Build and test locally: `npm run build`
- [ ] Verify `.htaccess` is deployed
- [ ] Test all routes after deployment

### Laravel API:
- [ ] Set `APP_DEBUG=false` in `.env`
- [ ] Set `APP_ENV=production` in `.env`
- [ ] Generate new `APP_KEY`
- [ ] Configure CORS allowed origins
- [ ] Run migrations and seeders
- [ ] Test API endpoints
- [ ] Set up SSL certificate (HTTPS)

## Continuous Deployment Flow

```
Developer pushes code
         ↓
GitHub Actions triggered
         ↓
   Build & Test
         ↓
    Deploy via FTP
         ↓
    Production Live
```

## Support

For issues:
1. Check GitHub Actions logs
2. Check server error logs
3. Verify FTP credentials and paths
4. Test manual FTP upload first
