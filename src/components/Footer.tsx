import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteData } from '@/content/siteData';

const footerLinks = {
  navigation: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' }
  ],
  resources: [
    { name: 'Games', href: '/games' },
    { name: 'Playground', href: '/playground' },
    { name: 'AI Tools', href: '/ai' },
    { name: 'Blog', href: '/blog' }
  ]
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-card-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold gradient-text mb-4">
              {siteData.profile.name}
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              {siteData.profile.tagline}
            </p>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="w-9 h-9 p-0"
              >
                <a
                  href={siteData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="w-9 h-9 p-0"
              >
                <a
                  href={siteData.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                asChild
                className="w-9 h-9 p-0"
              >
                <a
                  href={`mailto:${siteData.contact.email}`}
                  aria-label="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                asChild
                className="w-9 h-9 p-0"
              >
                <a
                  href={siteData.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Resume"
                >
                  <FileText className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-card-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {siteData.profile.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2 sm:mt-0">
            Built with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};