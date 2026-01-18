<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\SiteSetting;

class SiteSettingsSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            [
                'setting_key' => 'general',
                'value' => [
                    'siteName' => 'Nuvetic',
                    'siteDescription' => 'Premium Software Engineering Studio',
                    'logoUrl' => '/assets/logo-white.svg',
                    'faviconUrl' => '/assets/favicon.ico',
                    'maintenanceMode' => false
                ]
            ],
            [
                'setting_key' => 'navbar',
                'value' => [
                    'links' => [
                        ['id' => 1, 'label' => 'Services', 'page' => 'SERVICES', 'visible' => true],
                        ['id' => 2, 'label' => 'Work', 'page' => 'WORK', 'visible' => true],
                        ['id' => 3, 'label' => 'Process', 'page' => 'PROCESS', 'visible' => true],
                        ['id' => 4, 'label' => 'About', 'page' => 'ABOUT', 'visible' => true],
                        ['id' => 5, 'label' => 'Insights', 'page' => 'INSIGHTS', 'visible' => true]
                    ],
                    'ctaButton' => [
                        'text' => 'Book a Call',
                        'page' => 'CONTACT',
                        'enabled' => true
                    ]
                ]
            ],
            [
                'setting_key' => 'footer',
                'value' => [
                    'description' => 'Nuvetic is a premium software engineering studio building secure, scalable systems across web, mobile, SaaS, automation, and AI.',
                    'trustItems' => [
                        ['id' => 1, 'icon' => 'ShieldCheck', 'label' => 'Security-first delivery'],
                        ['id' => 2, 'icon' => 'FileText', 'label' => 'NDA available'],
                        ['id' => 3, 'icon' => 'Clock', 'label' => '24h response time']
                    ],
                    'contact' => [
                        'address' => 'San Francisco, CA 94102',
                        'addressNote' => 'Serving clients worldwide',
                        'email' => 'hello@nuvetic.com',
                        'phone' => '+1 (415) 555-1234'
                    ],
                    'services' => [
                        'Web Applications',
                        'Mobile Apps (iOS / Android)',
                        'Desktop Applications',
                        'SaaS Engineering',
                        'AI & LLM Systems',
                        'Automation & Integrations',
                        'Security Engineering'
                    ],
                    'cta' => [
                        'title' => 'Start a Project',
                        'text' => 'Have an idea or system to build? We\'ll help define scope, architecture, and delivery—without obligation.',
                        'buttonText' => 'Book a Strategy Call',
                        'subText' => 'Discovery-first • Secure delivery • Clear milestones',
                        'page' => 'CONTACT'
                    ],
                    'copyrightText' => '© 2026 Nuvetic. All rights reserved.',
                    'socialLinks' => [
                        ['id' => 1, 'platform' => 'LinkedIn', 'url' => 'https://linkedin.com/company/nuvetic'],
                        ['id' => 2, 'platform' => 'Twitter', 'url' => 'https://twitter.com/nuvetic'],
                        ['id' => 3, 'platform' => 'Github', 'url' => 'https://github.com/nuvetic']
                    ]
                ]
            ],
            [
                'setting_key' => 'integrations',
                'value' => [
                    'chatbot' => [
                        'enabled' => true,
                        'provider' => 'openai',
                        'config' => [
                            'apiKey' => '',
                            'model' => 'gpt-4-turbo',
                            'scriptTag' => '',
                            'webhookUrl' => ''
                        ],
                        'welcomeMessage' => 'Hi there! Looking to build scalable software? 👋',
                        'primaryColor' => '#4f46e5'
                    ],
                    'analytics' => [
                        'googleAnalyticsId' => 'G-XXXXXXXXXX',
                        'clarityId' => ''
                    ]
                ]
            ],
            [
                'setting_key' => 'email',
                'value' => [
                    'adminEmail' => 'hello@nuvetic.com',
                    'smtpHost' => 'smtp.postmarkapp.com',
                    'smtpPort' => '587',
                    'smtpUser' => 'pm_api_token',
                    'smtpSecure' => true
                ]
            ]
        ];

        foreach ($settings as $setting) {
            SiteSetting::updateOrCreate(
                ['setting_key' => $setting['setting_key']],
                ['value' => $setting['value']]
            );
        }
    }
}
