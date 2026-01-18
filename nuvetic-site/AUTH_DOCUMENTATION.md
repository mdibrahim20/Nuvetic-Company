# Authentication System Documentation

## Overview
The application now uses a secure authentication system with JWT token-based authentication, ready for Laravel API integration.

## Architecture

### Components

1. **AuthContext** (`src/contexts/AuthContext.jsx`)
   - Manages authentication state globally
   - Handles login, logout, and token verification
   - Persists auth state in localStorage
   - Provides `useAuth()` hook for accessing auth state

2. **ProtectedRoute** (`src/components/ProtectedRoute.jsx`)
   - Middleware component for protecting admin routes
   - Redirects unauthenticated users to login
   - Shows loading state during auth verification
   - Saves attempted URL for redirect after login

3. **API Service** (`src/services/api.js`)
   - Centralized API communication layer
   - Handles authentication headers
   - Manages 401 unauthorized responses
   - Ready for Laravel backend integration

## Current Implementation (Mock)

### Default Credentials
- **Email:** `admin@nuvetic.com`
- **Password:** `admin123`

The current implementation uses a mock authentication system that:
- Simulates API delay (1 second)
- Returns mock user data
- Stores token in localStorage
- Works completely client-side

## Laravel API Integration

### Step 1: Environment Setup

Create a `.env` file (copy from `.env.example`):

```env
VITE_API_URL=https://your-laravel-backend.com/api
```

### Step 2: Laravel Backend Requirements

Your Laravel API should provide the following endpoints:

#### Authentication Endpoints

**POST /api/login**
```json
Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com",
    "role": "admin"
  },
  "token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}

Error Response (401):
{
  "message": "Invalid credentials"
}
```

**POST /api/logout**
```json
Headers:
{
  "Authorization": "Bearer {token}"
}

Response (200):
{
  "message": "Successfully logged out"
}
```

**GET /api/verify-token**
```json
Headers:
{
  "Authorization": "Bearer {token}"
}

Response (200):
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com",
    "role": "admin"
  }
}
```

**GET /api/user**
```json
Headers:
{
  "Authorization": "Bearer {token}"
}

Response (200):
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com",
    "role": "admin"
  }
}
```

### Step 3: Enable Real API in AuthContext

In `src/contexts/AuthContext.jsx`, update the `login` function:

```javascript
const login = async (email, password) => {
  try {
    // Use the real API instead of mock
    const { user, token } = await authAPI.login(email, password);
    
    setUser(user);
    setToken(token);
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
    
    return { user, token };
  } catch (error) {
    throw error;
  }
};
```

Update the `verifyToken` function:

```javascript
const verifyToken = async () => {
  if (!token) return false;
  
  try {
    const { user } = await authAPI.verifyToken();
    setUser(user);
    return true;
  } catch (error) {
    console.error('Token verification failed:', error);
    logout();
    return false;
  }
};
```

### Step 4: Laravel Backend Setup (Recommended)

#### Install Laravel Sanctum or Passport

**For Sanctum (Recommended for SPA):**
```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

**Update config/sanctum.php:**
```php
'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', 'localhost,localhost:5173,127.0.0.1')),
```

**Update .env:**
```env
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

#### Create Authentication Controller

```php
// app/Http/Controllers/Api/AuthController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        $user = Auth::user();
        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role ?? 'admin',
            ],
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Successfully logged out'
        ]);
    }

    public function verifyToken(Request $request)
    {
        return response()->json([
            'user' => [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => $request->user()->role ?? 'admin',
            ]
        ]);
    }

    public function user(Request $request)
    {
        return response()->json([
            'user' => $request->user()
        ]);
    }
}
```

#### Add Routes

```php
// routes/api.php

use App\Http\Controllers\Api\AuthController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/verify-token', [AuthController::class, 'verifyToken']);
    Route::get('/user', [AuthController::class, 'user']);
});
```

### Step 5: CORS Configuration

**Update config/cors.php:**
```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:5173'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
'supports_credentials' => true,
```

## Security Features

1. **Token-based Authentication**: Uses JWT tokens for stateless authentication
2. **LocalStorage Persistence**: Maintains session across page refreshes
3. **Automatic Token Validation**: Verifies token on app load
4. **Protected Routes**: Middleware prevents unauthorized access
5. **401 Handling**: Automatically redirects to login on token expiration
6. **Secure Headers**: All API requests include Authorization header

## Usage

### In Components

```javascript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Welcome, {user.name}!</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  );
}
```

### Making Authenticated API Calls

```javascript
import { adminAPI } from '../services/api';

// The token is automatically included
const stats = await adminAPI.getDashboardStats();
```

## Testing

1. Start development server: `npm run dev`
2. Navigate to `http://localhost:5173/admin/login`
3. Login with mock credentials
4. Verify redirect to dashboard
5. Test protected routes by manually navigating to admin URLs
6. Test logout functionality
7. Verify token persistence by refreshing the page

## Troubleshooting

### Login Not Redirecting
- Check browser console for errors
- Verify AuthProvider wraps the App component
- Check that navigate() is being called in handleSubmit

### 401 Errors
- Verify token is being sent in headers
- Check Laravel CORS configuration
- Ensure Sanctum is properly configured

### Token Not Persisting
- Check localStorage in browser dev tools
- Verify AuthContext useEffect runs on mount
- Check for localStorage permission issues

## Next Steps

1. Create `.env` file with your Laravel API URL
2. Set up Laravel backend with Sanctum
3. Uncomment real API calls in AuthContext
4. Test with your actual backend
5. Add role-based access control if needed
6. Implement refresh token mechanism (optional)
