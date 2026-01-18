<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContentPage;
use Illuminate\Http\Request;

class ContentController extends Controller
{
    public function getContent($pageKey)
    {
        $page = ContentPage::where('page_key', $pageKey)->first();
        
        if (!$page) {
            return response()->json(['content' => null], 404);
        }

        return response()->json(['content' => $page->content]);
    }

    public function updateContent(Request $request, $pageKey)
    {
        $request->validate([
            'content' => 'required|array',
        ]);

        $page = ContentPage::updateOrCreate(
            ['page_key' => $pageKey],
            ['content' => $request->content]
        );

        return response()->json([
            'success' => true,
            'content' => $page->content
        ]);
    }

    public function getAllContent()
    {
        $pages = ContentPage::all()->pluck('content', 'page_key');
        return response()->json($pages);
    }
}