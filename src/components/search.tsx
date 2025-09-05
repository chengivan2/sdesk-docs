import React, { useState, useEffect, useRef } from 'react';
import { Search, FileText } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card } from './ui/card';

import { Index } from 'flexsearch';

interface SearchResult {
  id: string;
  title: string;
  content: string;
  section: string;
}

interface SearchComponentProps {
  onNavigate: (pageId: string) => void;
}

export function SearchComponent({ onNavigate }: SearchComponentProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState<Index | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const docs = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      content: 'Welcome to SafariDesk ticketing system. This guide will help you get started with creating, managing, and resolving tickets efficiently.',
      section: 'Introduction'
    },
    {
      id: 'creating-tickets',
      title: 'Creating Tickets',
      content: 'Learn how to create new tickets, set priorities, assign to team members, and add descriptions with attachments.',
      section: 'Tickets'
    },
    {
      id: 'ticket-workflows',
      title: 'Ticket Workflows',
      content: 'Understand ticket lifecycle, status transitions, approval processes, and automated workflow rules.',
      section: 'Tickets'
    },
    {
      id: 'user-management',
      title: 'User Management',
      content: 'Manage user accounts, roles, permissions, team assignments, and access controls in your organization.',
      section: 'Administration'
    },
    {
      id: 'api-reference',
      title: 'API Reference',
      content: 'Complete API documentation for integrating with SafariDesk, including authentication, endpoints, and examples.',
      section: 'Developer'
    },
    {
      id: 'webhooks',
      title: 'Webhooks',
      content: 'Set up webhooks to receive real-time notifications about ticket events, status changes, and system updates.',
      section: 'Developer'
    },
    {
      id: 'analytics',
      title: 'Analytics & Reporting',
      content: 'Generate reports, view analytics dashboards, track team performance, and export data for analysis.',
      section: 'Features'
    },
    {
      id: 'integrations',
      title: 'Integrations',
      content: 'Connect with popular tools like Slack, Microsoft Teams, Jira, GitHub, and other third-party services.',
      section: 'Features'
    }
  ];

  useEffect(() => {
    const searchIndex = new Index({
      tokenize: 'forward',
      cache: true,
      resolution: 9
    });

    docs.forEach((doc) => {
      searchIndex.add(doc.id, `${doc.title} ${doc.content} ${doc.section}`);
    });

    setIndex(searchIndex);
  }, []);

  useEffect(() => {
    if (!index || !query.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const searchResults = index.search(query, { limit: 5 });
    const matchedDocs = searchResults.map(id => 
      docs.find(doc => doc.id === id)
    ).filter(Boolean) as SearchResult[];

    setResults(matchedDocs);
    setIsOpen(matchedDocs.length > 0);
  }, [query, index]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleResultClick = (pageId: string) => {
    onNavigate(pageId);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search documentation..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 pr-4 bg-input-background"
          onFocus={() => query && setIsOpen(true)}
        />
      </div>

      {isOpen && results.length > 0 && (
        <Card className="absolute top-full mt-2 w-full z-50 p-2 shadow-lg">
          <div className="space-y-1">
            {results.map((result) => (
              <Button
                key={result.id}
                variant="ghost"
                className="w-full justify-start p-3 h-auto"
                onClick={() => handleResultClick(result.id)}
              >
                <FileText className="w-4 h-4 mr-3 flex-shrink-0" />
                <div className="text-left">
                  <div className="font-medium">{result.title}</div>
                  <div className="text-sm text-muted-foreground truncate">
                    {result.section} • {result.content.substring(0, 60)}...
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}