<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    public function index()
    {
        $leads = Lead::orderBy('created_at', 'desc')->get();
        
        return response()->json([
            'meta' => [
                'updatedAt' => now()->toIso8601String(),
                'version' => '1.0',
            ],
            'leads' => $leads,
            'ui' => [
                'lastFilters' => []
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|email',
            'company' => 'nullable|string',
            'project_type' => 'nullable|string',
            'timeline' => 'nullable|string',
            'budget' => 'nullable|string',
            'goals' => 'nullable|string',
            'tags' => 'nullable|array',
            'notes' => 'nullable|string',
            'assignee' => 'nullable|string',
            'status' => 'nullable|in:new,responded,archived,contacted,qualified,proposal,won,lost',
        ]);

        $lead = Lead::create($validated);

        return response()->json([
            'success' => true,
            'lead' => $lead
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $lead = Lead::findOrFail($id);

        $validated = $request->validate([
            'first_name' => 'sometimes|string',
            'last_name' => 'sometimes|string',
            'email' => 'sometimes|email',
            'company' => 'nullable|string',
            'project_type' => 'nullable|string',
            'timeline' => 'nullable|string',
            'budget' => 'nullable|string',
            'goals' => 'nullable|string',
            'tags' => 'nullable|array',
            'notes' => 'nullable|string',
            'assignee' => 'nullable|string',
            'status' => 'nullable|in:new,responded,archived,contacted,qualified,proposal,won,lost',
            'responded_at' => 'nullable|date',
        ]);

        $lead->update($validated);

        return response()->json([
            'success' => true,
            'lead' => $lead
        ]);
    }

    public function destroy($id)
    {
        $lead = Lead::findOrFail($id);
        $lead->delete();

        return response()->json([
            'success' => true,
            'message' => 'Lead deleted successfully'
        ]);
    }

    public function sendEmail(Request $request, $id)
    {
        $lead = Lead::findOrFail($id);

        $validated = $request->validate([
            'subject' => 'required|string',
            'message' => 'required|string',
        ]);

        try {
            // Send email using Laravel Mail
            \Mail::send([], [], function ($message) use ($lead, $validated) {
                $message->to($lead->email, "{$lead->first_name} {$lead->last_name}")
                    ->subject($validated['subject'])
                    ->html(nl2br(e($validated['message'])));
            });

            return response()->json([
                'success' => true,
                'message' => 'Email sent successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to send email: ' . $e->getMessage()
            ], 500);
        }
    }
}