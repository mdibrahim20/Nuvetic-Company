<?php

namespace App\Http\Controllers;

use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SiteSettingController extends Controller
{
    /**
     * Get all site settings
     */
    public function index()
    {
        $settings = SiteSetting::all();
        return response()->json($settings);
    }

    /**
     * Get a specific setting by key
     */
    public function show($settingKey)
    {
        $setting = SiteSetting::where('setting_key', $settingKey)->first();
        
        if (!$setting) {
            return response()->json(['error' => 'Setting not found'], 404);
        }
        
        return response()->json($setting);
    }

    /**
     * Create a new setting
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'setting_key' => 'required|string|unique:site_settings,setting_key|max:255',
            'value' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $setting = SiteSetting::create($request->only(['setting_key', 'value']));
        
        return response()->json($setting, 201);
    }

    /**
     * Update an existing setting
     */
    public function update(Request $request, $settingKey)
    {
        $setting = SiteSetting::where('setting_key', $settingKey)->first();
        
        if (!$setting) {
            return response()->json(['error' => 'Setting not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'value' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $setting->update(['value' => $request->value]);
        
        return response()->json($setting);
    }

    /**
     * Delete a setting
     */
    public function destroy($settingKey)
    {
        $setting = SiteSetting::where('setting_key', $settingKey)->first();
        
        if (!$setting) {
            return response()->json(['error' => 'Setting not found'], 404);
        }

        $setting->delete();
        
        return response()->json(['message' => 'Setting deleted successfully']);
    }
}
