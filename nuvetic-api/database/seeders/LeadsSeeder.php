<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Lead;

class LeadsSeeder extends Seeder
{
    public function run(): void
    {
        $leads = [
            [
                'first_name' => 'Jane',
                'last_name' => 'Doe',
                'email' => 'jane@acme.com',
                'company' => 'Acme Inc.',
                'project_type' => 'AI Chatbot / RAG',
                'timeline' => '1–2 months',
                'budget' => '$50k – $100k',
                'goals' => 'We need a RAG assistant for internal policy + support docs, with permissions per department. Need evals + monitoring.',
                'tags' => json_encode(['AI', 'RAG', 'Enterprise']),
                'notes' => '',
                'assignee' => 'Unassigned',
                'status' => 'new',
                'created_at' => '2026-01-05 09:14:00'
            ],
            [
                'first_name' => 'John',
                'last_name' => 'Smith',
                'email' => 'john@techstartup.io',
                'company' => 'TechStartup',
                'project_type' => 'Web App',
                'timeline' => '2–4 weeks',
                'budget' => '$25k – $50k',
                'goals' => 'Need a customer portal with authentication, dashboard, and payment integration. Should be mobile-responsive.',
                'tags' => json_encode(['Web', 'SaaS', 'Payments']),
                'notes' => '',
                'assignee' => 'Unassigned',
                'status' => 'new',
                'created_at' => '2026-01-06 14:22:00'
            ],
            [
                'first_name' => 'Sarah',
                'last_name' => 'Johnson',
                'email' => 'sarah@healthtech.com',
                'company' => 'HealthTech Solutions',
                'project_type' => 'Mobile App',
                'timeline' => '3–6 months',
                'budget' => '$100k+',
                'goals' => 'Healthcare app for patient monitoring with HIPAA compliance. Need iOS and Android native apps with real-time data sync.',
                'tags' => json_encode(['Mobile', 'Healthcare', 'HIPAA', 'iOS', 'Android']),
                'notes' => 'High priority - compliance critical',
                'assignee' => 'Unassigned',
                'status' => 'new',
                'created_at' => '2026-01-07 10:45:00'
            ]
        ];

        foreach ($leads as $lead) {
            Lead::create($lead);
        }
    }
}
