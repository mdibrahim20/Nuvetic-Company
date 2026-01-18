<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LeadController extends Controller
{
    /**
     * Get all leads
     */
    public function index(Request $request)
    {
        $query = Lead::query();

        // Filter by status
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        // Filter by project type
        if ($request->has('project_type') && $request->project_type !== 'all') {
            $query->where('project_type', $request->project_type);
        }

        // Search query
        if ($request->has('query') && $request->query) {
            $searchQuery = $request->query;
            $query->where(function($q) use ($searchQuery) {
                $q->where('first_name', 'like', "%{$searchQuery}%")
                  ->orWhere('last_name', 'like', "%{$searchQuery}%")
                  ->orWhere('email', 'like', "%{$searchQuery}%")
                  ->orWhere('company', 'like', "%{$searchQuery}%")
                  ->orWhere('goals', 'like', "%{$searchQuery}%");
            });
        }

        // Sort
        $sortBy = $request->get('sort', 'created_at');
        $sortOrder = $request->get('order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $leads = $query->get();
        
        return response()->json($leads);
    }

    /**
     * Get a specific lead
     */
    public function show($id)
    {
        $lead = Lead::find($id);
        
        if (!$lead) {
            return response()->json(['error' => 'Lead not found'], 404);
        }
        
        return response()->json($lead);
    }

    /**
     * Create a new lead (from contact form submission)
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'company' => 'nullable|string|max:255',
            'project_type' => 'nullable|string|max:255',
            'timeline' => 'nullable|string|max:255',
            'budget' => 'nullable|string|max:255',
            'goals' => 'nullable|string',
            'tags' => 'nullable|array',
            'notes' => 'nullable|string',
            'assignee' => 'nullable|string|max:255',
            'status' => 'nullable|in:new,responded,archived,contacted,qualified,proposal,won,lost',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $data = $request->all();
        $data['status'] = $data['status'] ?? 'new';
        
        $lead = Lead::create($data);
        
        return response()->json($lead, 201);
    }

    /**
     * Update an existing lead
     */
    public function update(Request $request, $id)
    {
        $lead = Lead::find($id);
        
        if (!$lead) {
            return response()->json(['error' => 'Lead not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'first_name' => 'sometimes|required|string|max:255',
            'last_name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|max:255',
            'company' => 'nullable|string|max:255',
            'project_type' => 'nullable|string|max:255',
            'timeline' => 'nullable|string|max:255',
            'budget' => 'nullable|string|max:255',
            'goals' => 'nullable|string',
            'tags' => 'nullable|array',
            'notes' => 'nullable|string',
            'assignee' => 'nullable|string|max:255',
            'status' => 'nullable|in:new,responded,archived,contacted,qualified,proposal,won,lost',
            'responded_at' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $lead->update($request->all());
        
        return response()->json($lead);
    }

    /**
     * Delete a lead
     */
    public function destroy($id)
    {
        $lead = Lead::find($id);
        
        if (!$lead) {
            return response()->json(['error' => 'Lead not found'], 404);
        }

        $lead->delete();
        
        return response()->json(['message' => 'Lead deleted successfully']);
    }

    /**
     * Bulk update lead status
     */
    public function bulkUpdateStatus(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'ids' => 'required|array',
            'ids.*' => 'exists:leads,id',
            'status' => 'required|in:new,responded,archived,contacted,qualified,proposal,won,lost',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        Lead::whereIn('id', $request->ids)->update(['status' => $request->status]);
        
        return response()->json(['message' => 'Leads updated successfully']);
    }
}
