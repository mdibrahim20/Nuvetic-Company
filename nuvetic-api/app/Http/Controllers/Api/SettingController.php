<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function getSettings($settingKey = null)
    {
        if ($settingKey) {
            $setting = SiteSetting::where('setting_key', $settingKey)->first();
            
            if (!$setting) {
                return response()->json(['value' => null], 404);
            }

            return response()->json(['value' => $setting->value]);
        }

        $settings = SiteSetting::all()->pluck('value', 'setting_key');
        return response()->json($settings);
    }

    public function updateSettings(Request $request, $settingKey)
    {
        $request->validate([
            'value' => 'required|array',
        ]);

        $setting = SiteSetting::updateOrCreate(
            ['setting_key' => $settingKey],
            ['value' => $request->value]
        );

        return response()->json([
            'success' => true,
            'value' => $setting->value
        ]);
    }
}