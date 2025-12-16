'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Activity, Shield, Users } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'MediApp',
  brandTagline: 'Streamline Healthcare Operations with Intelligent Medical Practice Management',
  ctaText: 'Get Started',
  ctaHref: '/signup',
  navigationItems: [
    { label: 'Home', href: '#hero', icon: 'Activity' },
    { label: 'Features', href: '#features', icon: 'Shield' },
  ],
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = (iconName: string) => {
    const icons = {
      Activity: Activity,
      Shield: Shield,
      Users: Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Activity;
    return <IconComponent className="h-4 w-4" />;
  };

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
    setIsOpen(false);
  };

  return (
    <section
      id="navigation"
      className="bg-background text-foreground border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Activity className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span
                className="text-xl font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
                onClick={() => navigate('#hero')}
                data-editable="brandName"
              >
                {config.brandName}
              </span>
              <span
                className="text-xs text-muted-foreground hidden sm:block max-w-xs truncate"
                data-editable="brandTagline"
              >
                {config.brandTagline}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {config.navigationItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(item.href)}
                className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors duration-200 group"
                data-editable-href={`navigationItems[${idx}].href`}
                data-href={item.href}
              >
                <span className="group-hover:text-primary transition-colors">
                  {getIcon(item.icon)}
                </span>
                <span data-editable={`navigationItems[${idx}].label`}>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              onClick={handleCTAClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="border-border">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card text-card-foreground border-border">
                <div className="flex flex-col space-y-6 mt-8">
                  {/* Mobile Brand */}
                  <div className="flex items-center space-x-3 pb-6 border-b border-border">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-card-foreground" data-editable="brandName">
                        {config.brandName}
                      </span>
                      <span className="text-xs text-muted-foreground" data-editable="brandTagline">
                        {config.brandTagline}
                      </span>
                    </div>
                  </div>

                  {/* Mobile Navigation Items */}
                  <div className="flex flex-col space-y-4">
                    {config.navigationItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleNavClick(item.href)}
                        className="flex items-center space-x-3 text-left p-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors group"
                        data-editable-href={`navigationItems[${idx}].href`}
                        data-href={item.href}
                      >
                        <span className="text-primary group-hover:text-accent-foreground">
                          {getIcon(item.icon)}
                        </span>
                        <span
                          className="font-medium"
                          data-editable={`navigationItems[${idx}].label`}
                        >
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Mobile CTA */}
                  <div className="pt-6 border-t border-border">
                    <Button
                      onClick={handleCTAClick}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </section>
  );
}
