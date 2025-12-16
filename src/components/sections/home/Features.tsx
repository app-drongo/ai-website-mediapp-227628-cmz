'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Stethoscope,
  Calendar,
  FileText,
  Users,
  Shield,
  BarChart3,
  Clock,
  Heart,
  Database,
} from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need to Run Your Practice Efficiently',
  sectionSubtitle: 'Powerful features designed specifically for healthcare professionals',
  features: [
    {
      icon: 'Stethoscope',
      title: 'Patient Management',
      description:
        'Comprehensive patient records, medical history tracking, and secure data management with HIPAA compliance.',
      badge: 'Core Feature',
    },
    {
      icon: 'Calendar',
      title: 'Smart Scheduling',
      description:
        'AI-powered appointment scheduling with automated reminders, waitlist management, and resource optimization.',
      badge: 'Popular',
    },
    {
      icon: 'FileText',
      title: 'Electronic Health Records',
      description:
        'Complete EHR system with customizable templates, e-prescriptions, and seamless lab integration.',
      badge: 'Essential',
    },
    {
      icon: 'BarChart3',
      title: 'Analytics & Reporting',
      description:
        'Real-time insights into practice performance, patient outcomes, and financial metrics with custom dashboards.',
      badge: 'Pro',
    },
    {
      icon: 'Shield',
      title: 'Security & Compliance',
      description:
        'Enterprise-grade security with end-to-end encryption, audit trails, and automated compliance monitoring.',
      badge: 'Security',
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Multi-provider workflows, role-based access control, and integrated communication tools for your entire team.',
      badge: 'Team',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Stethoscope,
  Calendar,
  FileText,
  Users,
  Shield,
  BarChart3,
  Clock,
  Heart,
  Database,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getBadgeVariant = (badge: string) => {
    switch (badge.toLowerCase()) {
      case 'popular':
        return 'default';
      case 'pro':
        return 'secondary';
      case 'security':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Stethoscope;

            return (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge variant={getBadgeVariant(feature.badge)} className="text-xs">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>

                  {/* Hover Effect */}
                  <div className="mt-6 pt-6 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center text-primary text-sm font-medium">
                      Learn more
                      <svg
                        className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-muted/50 text-muted-foreground rounded-2xl p-8 sm:p-12">
            <div className="max-w-2xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="bg-primary/10 text-primary p-4 rounded-full">
                  <Heart className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Built for Healthcare Professionals
              </h3>
              <p className="text-lg leading-relaxed">
                Every feature is designed with medical workflows in mind, ensuring your practice
                runs smoothly while maintaining the highest standards of patient care and data
                security.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
