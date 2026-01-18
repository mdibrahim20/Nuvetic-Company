<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Database\QueryException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        try {
            $request->validate([
                'email' => 'required|email',
                'password' => 'required',
            ]);

            $user = User::where('email', $request->email)->first();

            if (! $user || ! Hash::check($request->password, $user->password)) {
                throw ValidationException::withMessages([
                    'email' => ['The provided credentials are incorrect.'],
                ]);
            }

            $token = $user->createToken('auth-token')->plainTextToken;

            return response()->json([
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => 'admin',
                ],
                'token' => $token,
            ]);
        } catch (QueryException $e) {
            return response()->json([
                'message' => 'Database connection failed. Please ensure the database server is running and try again.',
                'error' => 'SERVICE_UNAVAILABLE'
            ], 503);
        } catch (\PDOException $e) {
            return response()->json([
                'message' => 'Unable to connect to the database. Please contact support if this issue persists.',
                'error' => 'DATABASE_ERROR'
            ], 503);
        } catch (ValidationException $e) {
            throw $e;
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'An unexpected error occurred. Please try again later.',
                'error' => 'INTERNAL_ERROR'
            ], 500);
        }
    }

    public function logout(Request $request)
    {
        try {
            $request->user()->currentAccessToken()->delete();

            return response()->json([
                'message' => 'Logged out successfully',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Logout completed (with errors)',
            ]);
        }
    }

    public function verifyToken(Request $request)
    {
        try {
            return response()->json([
                'valid' => true,
                'user' => [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'role' => 'admin',
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'valid' => false,
                'message' => 'Token verification failed',
            ], 401);
        }
    }

    public function getProfile(Request $request)
    {
        try {
            return response()->json([
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'role' => 'admin',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Unable to retrieve profile',
            ], 500);
        }
    }
}