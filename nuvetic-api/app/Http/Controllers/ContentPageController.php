<?php

namespace App\Http\Controllers;

use App\Models\ContentPage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContentPageController extends Controller
{
    /**
     * Get all content pages
     */
    public function index()
    {
        $pages = ContentPage::all();
        return response()->json($pages);
    }

    /**
     * Get a specific content page by key
     */
    public function show($pageKey)
    {
        $page = ContentPage::where('page_key', $pageKey)->first();
        
        if (!$page) {
            return response()->json(['error' => 'Page not found'], 404);
        }
        
        return response()->json($page);
    }

    /**
     * Create a new content page
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'page_key' => 'required|string|unique:content_pages,page_key|max:255',
            'content' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $page = ContentPage::create($request->only(['page_key', 'content']));
        
        return response()->json($page, 201);
    }

    /**
     * Update an existing content page
     */
    public function update(Request $request, $pageKey)
    {
        $page = ContentPage::where('page_key', $pageKey)->first();
        
        if (!$page) {
            return response()->json(['error' => 'Page not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'content' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $page->update(['content' => $request->content]);
        
        return response()->json($page);
    }

    /**
     * Delete a content page
     */
    public function destroy($pageKey)
    {
        $page = ContentPage::where('page_key', $pageKey)->first();
        
        if (!$page) {
            return response()->json(['error' => 'Page not found'], 404);
        }

        $page->delete();
        
        return response()->json(['message' => 'Page deleted successfully']);
    }
}
