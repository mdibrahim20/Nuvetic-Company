<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ContentPage;

class ContentPagesSeeder extends Seeder
{
    public function run(): void
    {
        $pages = [
            // Homepage Content
            [
                'page_key' => 'homepage',
                'content' => [
                    'hero' => [
                        'badge' => [
                            'text' => 'Available for Q1 2026 Engineering Partnerships',
                            'show' => true
                        ],
                        'heading' => [
                            'line1' => 'We build systems.',
                            'line2' => 'You own the scale.',
                            'gradient' => true
                        ],
                        'description' => 'End-to-end software engineering for ambitious startups and enterprises. From strategy to scale, without the fluff.',
                        'buttons' => [
                            'primary' => ['text' => 'Start Your Project', 'show' => true],
                            'secondary' => ['text' => 'View Case Studies', 'show' => true]
                        ],
                        'trustedStack' => ['REACT', 'PYTHON', 'AWS', 'TORCH'],
                        'dashboard' => [
                            'enabled' => true,
                            'uptime' => '99.99%',
                            'latency' => 24
                        ]
                    ],
                    'companies' => [
                        ['name' => 'Stripe', 'logo' => '/logos/stripe.svg'],
                        ['name' => 'Shopify', 'logo' => '/logos/shopify.svg'],
                        ['name' => 'Notion', 'logo' => '/logos/notion.svg'],
                        ['name' => 'Slack', 'logo' => '/logos/slack.svg'],
                        ['name' => 'GitHub', 'logo' => '/logos/github.svg'],
                        ['name' => 'Vercel', 'logo' => '/logos/vercel.svg']
                    ],
                    'metrics' => [
                        'enabled' => true,
                        'items' => [
                            ['id' => 'response', 'value' => '24h', 'label' => 'Avg. response time', 'icon' => 'Mail'],
                            ['id' => 'uptime', 'value' => '99.9%', 'label' => 'Uptime-focused delivery', 'icon' => 'Gauge'],
                            ['id' => 'security', 'value' => 'OWASP', 'label' => 'Security baseline mindset', 'icon' => 'Shield'],
                            ['id' => 'cicd', 'value' => 'CI/CD', 'label' => 'Automated shipping pipeline', 'icon' => 'Workflow']
                        ]
                    ],
                    'services' => [
                        'enabled' => true,
                        'heading' => 'Services',
                        'subheading' => 'End-to-end engineering across platforms',
                        'items' => [
                            [
                                'id' => 'web',
                                'icon' => 'Globe',
                                'title' => 'Web Applications',
                                'description' => 'Scalable platforms and portals built for performance, reliability, and maintainability.',
                                'tags' => ['Next.js', 'Nuxt', 'APIs', 'Cloud']
                            ],
                            [
                                'id' => 'mobile',
                                'icon' => 'Smartphone',
                                'title' => 'Mobile Engineering',
                                'description' => 'iOS/Android apps that feel native—fast, polished, and designed for retention.',
                                'tags' => ['Swift', 'Kotlin', 'Flutter', 'React Native']
                            ],
                            [
                                'id' => 'ai',
                                'icon' => 'Cpu',
                                'title' => 'AI & LLM Systems',
                                'description' => 'Production-grade AI workflows, RAG pipelines, and chatbot integrations.',
                                'tags' => ['OpenAI', 'Claude', 'RAG', 'Evals']
                            ],
                            [
                                'id' => 'security',
                                'icon' => 'Shield',
                                'title' => 'Security Engineering',
                                'description' => 'Threat modeling, hardening, and compliance-ready architecture.',
                                'tags' => ['OWASP', 'SAST', 'Penetration', 'Compliance']
                            ]
                        ]
                    ]
                ]
            ],

            // About Page Content (Full from aboutContent.js)
            [
                'page_key' => 'about',
                'content' => [
                    'hero' => [
                        'badge' => 'About Nuvetic',
                        'title' => 'A product engineering studio built for serious delivery',
                        'subtitle' => 'We design and build secure, scalable software across web, mobile, desktop, automation, and AI—delivered with clarity, discipline, and measurable outcomes.',
                        'buttons' => [
                            'primary' => ['text' => 'Book a Strategy Call', 'show' => true],
                            'secondary' => ['text' => 'View Projects', 'show' => true]
                        ],
                        'trustPills' => [
                            'Clear milestones',
                            'Security-first mindset',
                            'Weekly demos',
                            'NDA available'
                        ]
                    ],
                    'stats' => [
                        ['id' => 1, 'value' => '50+', 'label' => 'Products & systems delivered'],
                        ['id' => 2, 'value' => '99.9%', 'label' => 'Uptime-minded delivery'],
                        ['id' => 3, 'value' => '24h', 'label' => 'Average response time'],
                        ['id' => 4, 'value' => 'NDA', 'label' => 'Available on request']
                    ],
                    'story' => [
                        'badge' => 'Why we exist',
                        'title' => 'Premium engineering, without the agency chaos',
                        'paragraphs' => [
                            'Nuvetic was created to help teams ship software that stays stable as it grows—products that scale technically and commercially.',
                            'We work with founders, SMEs, and enterprise teams who care about quality: performance, security, reliability, and UX that feels premium.',
                            'Our promise is simple: clear delivery, measurable progress, and engineering discipline from day one.'
                        ],
                        'tags' => ['Web', 'Mobile', 'Desktop', 'Automation', 'AI', 'Security']
                    ],
                    'values' => [
                        [
                            'id' => 1,
                            'title' => 'Engineering Integrity',
                            'description' => 'We recommend what\'s right for the product—even when it\'s not the easiest path.',
                            'icon' => 'Layers'
                        ],
                        [
                            'id' => 2,
                            'title' => 'Radical Clarity',
                            'description' => 'Clear scope, clear milestones, clear communication. No black boxes and no surprises.',
                            'icon' => 'Sparkles'
                        ],
                        [
                            'id' => 3,
                            'title' => 'Security by Default',
                            'description' => 'Threat-aware engineering with OWASP-aligned practices and disciplined releases.',
                            'icon' => 'Shield'
                        ],
                        [
                            'id' => 4,
                            'title' => 'Performance Matters',
                            'description' => 'Speed and reliability are features. We build systems users trust and enjoy using.',
                            'icon' => 'Gauge'
                        ]
                    ],
                    'leadership' => [
                        'badge' => 'Leadership',
                        'title' => 'Leadership team',
                        'subtitle' => 'A hands-on team that leads delivery, sets engineering standards, and stays close to outcomes.',
                        'members' => [
                            [
                                'id' => 1,
                                'name' => 'Founder / CEO',
                                'role' => 'Founder & Chief Executive Officer',
                                'bio' => 'Leads product direction, client partnerships, and delivery standards. Focused on building a premium engineering culture with measurable outcomes.',
                                'image' => '',
                                'linkedin' => '#',
                                'github' => '#'
                            ],
                            [
                                'id' => 2,
                                'name' => 'CTO',
                                'role' => 'Chief Technology Officer',
                                'bio' => 'Owns architecture, engineering quality, and scalability patterns across web, mobile, and platform systems.',
                                'image' => '',
                                'linkedin' => '#',
                                'github' => '#'
                            ],
                            [
                                'id' => 3,
                                'name' => 'Head of Product',
                                'role' => 'Product Strategy & UX',
                                'bio' => 'Turns business goals into product clarity—flows, UI, and roadmap. Ensures the build aligns with real user value.',
                                'image' => '',
                                'linkedin' => '#',
                                'github' => '#'
                            ],
                            [
                                'id' => 4,
                                'name' => 'Security Lead',
                                'role' => 'Application Security & DevSecOps',
                                'bio' => 'Threat modeling, OWASP baselines, secure SDLC and deployment gates. Keeps products stable and resilient.',
                                'image' => '',
                                'linkedin' => '#',
                                'github' => '#'
                            ]
                        ]
                    ],
                    'team' => [
                        'badge' => 'Team',
                        'title' => 'Meet the team',
                        'subtitle' => 'Specialists across engineering, AI, DevOps, and quality—focused on building production-grade systems.',
                        'members' => [
                            ['id' => 1, 'name' => 'Lead Frontend Engineer', 'role' => 'UI Systems & Performance', 'image' => ''],
                            ['id' => 2, 'name' => 'Lead Backend Engineer', 'role' => 'APIs, Databases & Scalability', 'image' => ''],
                            ['id' => 3, 'name' => 'Mobile Lead', 'role' => 'iOS / Android Delivery', 'image' => ''],
                            ['id' => 4, 'name' => 'AI Engineer', 'role' => 'RAG, Agents & Evaluation', 'image' => ''],
                            ['id' => 5, 'name' => 'DevOps Engineer', 'role' => 'CI/CD, Infra & Monitoring', 'image' => ''],
                            ['id' => 6, 'name' => 'QA Engineer', 'role' => 'Testing Strategy & Release Gates', 'image' => '']
                        ]
                    ],
                    'careers' => [
                        'badge' => 'Careers',
                        'title' => 'Work with Nuvetic',
                        'subtitle' => 'If you care about quality, clean engineering, and professional delivery—we\'d love to hear from you.',
                        'pitch' => [
                            'title' => 'Open to exceptional talent',
                            'description' => 'We hire for ownership, clarity, and craftsmanship. If you enjoy building systems that last, you\'ll fit in.',
                            'benefits' => [
                                'Remote-friendly collaboration',
                                'Engineering-first culture',
                                'Documentation + clean handoff',
                                'Security & quality discipline',
                                'Opportunity to lead',
                                'High-impact products'
                            ],
                            'hiringNote' => [
                                'label' => 'Hiring note',
                                'text' => 'You can apply even if you don\'t match every requirement. Strong projects and clear thinking matter more.'
                            ]
                        ],
                        'form' => [
                            'title' => 'Apply / Job placement',
                            'description' => 'Fill the form and share your CV/portfolio link. We\'ll reply if there\'s a match.',
                            'footer' => 'We reply if there\'s a match. We respect your privacy.'
                        ]
                    ],
                    'finalCta' => [
                        'badge' => 'Want to work with us as a client?',
                        'heading' => 'Let\'s build something scalable and secure',
                        'description' => 'Tell us what you\'re building. We\'ll propose a clear plan, timeline, and delivery approach.',
                        'buttons' => [
                            'primary' => ['text' => 'Book a Strategy Call', 'show' => true],
                            'secondary' => ['text' => 'Explore Services', 'show' => true]
                        ],
                        'footer' => 'No obligation • NDA available • We respond within 24 hours'
                    ]
                ]
            ],

            // Services Page Content  
            [
                'page_key' => 'services',
                'content' => [
                    'hero' => [
                        'badge' => 'Services',
                        'title' => 'End-to-end software engineering',
                        'subtitle' => 'From strategy to scale, we build production-grade systems—fast, secure, and built to last.'
                    ],
                    'services' => [
                        [
                            'id' => 'web-apps',
                            'icon' => 'Globe',
                            'title' => 'Web Applications',
                            'tagline' => 'Scalable, performant web platforms',
                            'description' => 'We build web apps that handle real traffic—optimized for speed, security, and maintainability.',
                            'features' => [
                                'React / Next.js / Nuxt frontends',
                                'Node / Python / Laravel APIs',
                                'Cloud deployment (AWS, GCP, Azure)',
                                'Performance optimization',
                                'Security hardening'
                            ],
                            'useCases' => [
                                'SaaS platforms',
                                'Admin dashboards',
                                'Customer portals',
                                'Internal tools'
                            ]
                        ],
                        [
                            'id' => 'mobile-apps',
                            'icon' => 'Smartphone',
                            'title' => 'Mobile Engineering',
                            'tagline' => 'Native iOS & Android experiences',
                            'description' => 'Fast, polished mobile apps built for retention and scale.',
                            'features' => [
                                'Swift / Kotlin native development',
                                'React Native / Flutter cross-platform',
                                'Offline-first architecture',
                                'Push notifications & deep linking',
                                'App Store optimization'
                            ],
                            'useCases' => [
                                'Consumer apps',
                                'Enterprise mobile tools',
                                'E-commerce apps',
                                'Booking systems'
                            ]
                        ],
                        [
                            'id' => 'ai-systems',
                            'icon' => 'Cpu',
                            'title' => 'AI & LLM Systems',
                            'tagline' => 'Production-ready AI workflows',
                            'description' => 'We build AI features that ship to production—RAG pipelines, chatbots, and custom ML workflows.',
                            'features' => [
                                'RAG pipelines with vector databases',
                                'OpenAI / Claude / custom model integration',
                                'Evaluation & monitoring',
                                'Guardrails & safety layers',
                                'Cost optimization'
                            ],
                            'useCases' => [
                                'AI chatbots',
                                'Document Q&A systems',
                                'Content generation',
                                'Classification & routing'
                            ]
                        ],
                        [
                            'id' => 'security',
                            'icon' => 'Shield',
                            'title' => 'Security Engineering',
                            'tagline' => 'Threat modeling & hardening',
                            'description' => 'We help teams ship secure software—from threat modeling to penetration testing.',
                            'features' => [
                                'OWASP-aligned security reviews',
                                'Threat modeling workshops',
                                'Penetration testing',
                                'Compliance mapping (SOC 2, HIPAA)',
                                'Secure CI/CD pipelines'
                            ],
                            'useCases' => [
                                'Pre-launch security reviews',
                                'Compliance prep',
                                'Incident response',
                                'Security training'
                            ]
                        ]
                    ]
                ]
            ],

            // Work Page Content (Full from workContent.js)
            [
                'page_key' => 'work',
                'content' => [
                    'hero' => [
                        'badge' => 'Projects',
                        'title' => 'Project Showcase',
                        'subtitle' => 'Explore our complete work library. Filter by platform, industry, or keywords to find relevant examples.'
                    ],
                    'filters' => [
                        'types' => ['All', 'Web', 'Mobile', 'AI', 'Security'],
                        'industries' => ['All', 'Banking', 'FinTech', 'Healthcare', 'Logistics', 'E-commerce', 'Enterprise'],
                        'sortOptions' => ['Newest', 'Oldest', 'A-Z']
                    ],
                    'projects' => [
                        [
                            'id' => 'p1',
                            'title' => 'Fintech Core Migration',
                            'type' => 'Web',
                            'industry' => 'Banking',
                            'year' => 2025,
                            'stat' => '40% cost reduction',
                            'color' => 'from-blue-600 to-indigo-600',
                            'url' => 'https://example.com',
                            'summary' => 'Modernized a legacy core into modular services with a faster release cycle.',
                            'problem' => 'Legacy services caused high infrastructure cost, slow releases, and fragile deployments.',
                            'outcome' => 'Reduced monthly spend and improved release velocity with CI/CD and observability.',
                            'stack' => ['Next.js', 'Node', 'PostgreSQL', 'Redis', 'RBAC', 'Observability']
                        ],
                        [
                            'id' => 'p2',
                            'title' => 'HealthAI Diagnostics',
                            'type' => 'AI',
                            'industry' => 'Healthcare',
                            'year' => 2025,
                            'stat' => '99.2% accuracy',
                            'color' => 'from-emerald-600 to-teal-600',
                            'url' => 'https://example.com',
                            'summary' => 'Deployed an AI workflow with validation, monitoring, and guardrails.',
                            'problem' => 'Clinicians needed faster screening with reliable predictions and strict validation.',
                            'outcome' => 'Production-ready model pipeline with eval harness and monitoring.',
                            'stack' => ['MLOps', 'Pipelines', 'Monitoring', 'Validation', 'Dashboards']
                        ],
                        [
                            'id' => 'p3',
                            'title' => 'Logistics Flow SaaS',
                            'type' => 'Web',
                            'industry' => 'Logistics',
                            'year' => 2024,
                            'stat' => '2.5s load time',
                            'color' => 'from-purple-600 to-pink-600',
                            'url' => 'https://example.com',
                            'summary' => 'Improved adoption with faster UI and simplified workflows for field teams.',
                            'problem' => 'Slow UI and brittle workflows reduced adoption and increased support tickets.',
                            'outcome' => 'Performance tuning + UX refactor to simplify daily operations.',
                            'stack' => ['SaaS', 'Multi-tenant', 'Caching', 'CI/CD', 'PostgreSQL']
                        ],
                        [
                            'id' => 'p4',
                            'title' => 'Crypto Wallet Mobile',
                            'type' => 'Mobile',
                            'industry' => 'FinTech',
                            'year' => 2024,
                            'stat' => '50k+ users',
                            'color' => 'from-orange-500 to-red-500',
                            'url' => 'https://example.com',
                            'summary' => 'A secure, fast wallet app with native-feel UX and safe key handling patterns.',
                            'problem' => 'Users needed smooth UX with strict security, storage, and crash-free performance.',
                            'outcome' => 'Shipped a polished app with secure storage patterns and monitoring.',
                            'stack' => ['Swift', 'Kotlin', 'Security', 'Analytics', 'Crash monitoring']
                        ],
                        [
                            'id' => 'p5',
                            'title' => 'Retail Auto-Bidding',
                            'type' => 'AI',
                            'industry' => 'E-commerce',
                            'year' => 2025,
                            'stat' => '15% revenue lift',
                            'color' => 'from-cyan-500 to-blue-500',
                            'url' => 'https://example.com',
                            'summary' => 'Automated decisioning with guardrails, reporting, and measurable revenue lift.',
                            'problem' => 'Manual bidding couldn\'t react fast enough to demand and inventory signals.',
                            'outcome' => 'Rules + ML decisioning with safe limits, audit logs, and dashboards.',
                            'stack' => ['Forecasting', 'Automation', 'Dashboards', 'A/B testing']
                        ],
                        [
                            'id' => 'p6',
                            'title' => 'Secure Chat Protocol',
                            'type' => 'Security',
                            'industry' => 'Enterprise',
                            'year' => 2025,
                            'stat' => 'Zero breaches',
                            'color' => 'from-slate-600 to-gray-600',
                            'url' => 'https://example.com',
                            'summary' => 'Designed a hardened messaging layer with secure release pipeline and verification.',
                            'problem' => 'Sensitive communication required strict security posture and audit-friendly design.',
                            'outcome' => 'Threat modeling + OWASP mapping + CI security checks reduced risk significantly.',
                            'stack' => ['Threat modeling', 'OWASP', 'Hardening', 'SAST/DAST', 'CI gates']
                        ]
                    ],
                    'cta' => [
                        'badge' => 'Want your project showcased here next?',
                        'heading' => 'Let\'s build something production-grade',
                        'description' => 'Share your goal and constraints. We\'ll propose a clear approach, timeline, and delivery plan—without fluff.',
                        'buttons' => [
                            'primary' => ['text' => 'Book a Strategy Call', 'show' => true],
                            'secondary' => ['text' => 'Explore Services', 'show' => true]
                        ],
                        'footer' => 'No obligation • NDA available • We respond within 24 hours'
                    ]
                ]
            ],

            // Process Page Content
            [
                'page_key' => 'process',
                'content' => [
                    'hero' => [
                        'badge' => 'Process',
                        'title' => 'How we deliver software',
                        'subtitle' => 'A proven playbook for shipping secure, scalable systems—from discovery to production.'
                    ],
                    'phases' => [
                        [
                            'id' => 1,
                            'title' => 'Discovery & Scoping',
                            'duration' => '1-2 weeks',
                            'icon' => 'Search',
                            'description' => 'We clarify goals, map constraints, and define a clear delivery plan.',
                            'deliverables' => [
                                'Technical requirements document',
                                'Architecture proposal',
                                'Timeline & milestones',
                                'Risk assessment'
                            ]
                        ],
                        [
                            'id' => 2,
                            'title' => 'Design & Architecture',
                            'duration' => '1-3 weeks',
                            'icon' => 'Layers',
                            'description' => 'We design the system architecture and plan the implementation.',
                            'deliverables' => [
                                'System architecture diagrams',
                                'Database schema',
                                'API specifications',
                                'Security plan'
                            ]
                        ],
                        [
                            'id' => 3,
                            'title' => 'Development',
                            'duration' => 'Varies',
                            'icon' => 'Code',
                            'description' => 'We build, test, and iterate in clear sprints with regular updates.',
                            'deliverables' => [
                                'Working software increments',
                                'Automated tests',
                                'Documentation',
                                'Sprint demos'
                            ]
                        ],
                        [
                            'id' => 4,
                            'title' => 'Launch & Support',
                            'duration' => 'Ongoing',
                            'icon' => 'Rocket',
                            'description' => 'We deploy to production and provide post-launch support.',
                            'deliverables' => [
                                'Production deployment',
                                'Monitoring setup',
                                'Runbooks',
                                '30-day support'
                            ]
                        ]
                    ]
                ]
            ],

            // Insights Page Content
            [
                'page_key' => 'insights',
                'content' => [
                    'hero' => [
                        'badge' => 'Insights',
                        'title' => 'Engineering Insights',
                        'subtitle' => 'Technical guides, architecture patterns, and lessons from building production systems.'
                    ],
                    'categories' => [
                        'All',
                        'Architecture',
                        'Security',
                        'AI/ML',
                        'DevOps',
                        'Product'
                    ],
                    'articles' => [
                        [
                            'id' => 1,
                            'title' => 'Building RAG Pipelines That Actually Work',
                            'slug' => 'rag-pipelines-production',
                            'category' => 'AI/ML',
                            'excerpt' => 'Lessons from building production RAG systems—chunking strategies, eval harnesses, and cost optimization.',
                            'readTime' => 8,
                            'publishedAt' => '2026-01-05',
                            'author' => 'Alex Chen',
                            'featured' => true
                        ],
                        [
                            'id' => 2,
                            'title' => 'Threat Modeling for Startups',
                            'slug' => 'threat-modeling-startups',
                            'category' => 'Security',
                            'excerpt' => 'A practical guide to threat modeling for early-stage teams—without the enterprise overhead.',
                            'readTime' => 6,
                            'publishedAt' => '2025-12-28',
                            'author' => 'Alex Chen',
                            'featured' => true
                        ]
                    ]
                ]
            ],

            // Contact Page Content
            [
                'page_key' => 'contact',
                'content' => [
                    'hero' => [
                        'badge' => 'Contact',
                        'title' => 'Start a project with Nuvetic',
                        'subtitle' => 'Tell us what you\'re building. We\'ll recommend the best approach, scope, and next steps—without fluff.',
                        'trustPills' => [
                            'NDA available',
                            'Security-first mindset',
                            'Clear milestones',
                            'Response within 24 hours'
                        ]
                    ],
                    'form' => [
                        'title' => 'Project inquiry',
                        'subtitle' => 'Share the basics. The more context you provide, the faster we can propose a clear plan.',
                        'estimateLabel' => '~2 minutes',
                        'submitText' => 'Send Inquiry'
                    ],
                    'contactInfo' => [
                        'email' => 'hello@nuvetic.com',
                        'phone' => 'Available on request',
                        'location' => 'Remote worldwide',
                        'responseTime' => 'We typically respond within 24 hours.'
                    ]
                ]
            ],

            // Chatbot Content
            [
                'page_key' => 'chatbot',
                'content' => [
                    'ui' => [
                        'brand' => [
                            'avatarLetter' => 'N',
                            'name' => 'Nuvetic Assistant',
                            'statusText' => 'Online',
                            'statusDot' => true
                        ],
                        'toggleButton' => ['show' => true],
                        'window' => ['width' => 400, 'height' => 520],
                        'theme' => [
                            'headerGradient' => 'from-indigo-900/50 to-purple-900/50',
                            'accentGradient' => 'from-indigo-600 to-purple-600'
                        ],
                        'labels' => [
                            'inputPlaceholder' => 'Type your message...',
                            'typingLabel' => 'Typing...',
                            'closeAria' => 'Close',
                            'sendAria' => 'Send'
                        ]
                    ],
                    'behavior' => [
                        'showTypingIndicator' => true,
                        'typingDelayMs' => 900
                    ],
                    'onboarding' => [
                        'welcomeMessage' => 'Hi there! Looking to build scalable software? 👋',
                        'quickReplies' => ['Web App', 'AI / RAG', 'Security Review', 'Pricing', 'Timeline']
                    ],
                    'playbooks' => [
                        [
                            'id' => 'pricing',
                            'title' => 'Pricing',
                            'keywords' => ['price', 'pricing', 'cost', 'budget', 'rate'],
                            'responses' => [
                                'We typically scope work into clear milestones and pricing depends on complexity, security/compliance, and timeline.',
                                'If you share your rough timeline + budget range, I can recommend the best approach.'
                            ],
                            'quickReplies' => ['<$25k', '$25k–$50k', '$50k–$100k', '$100k+', 'Not sure']
                        ]
                    ]
                ]
            ]
        ];

        foreach ($pages as $page) {
            ContentPage::updateOrCreate(
                ['page_key' => $page['page_key']],
                ['content' => $page['content']]
            );
        }
    }
}
