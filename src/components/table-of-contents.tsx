import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface TocItem {
  id: string;
  title: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [tocItems, setTocItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const headingRegex = /^(#{1,3})\s+(.+)$/gm;
    const items: TocItem[] = [];
    let match;

    while ((match = headingRegex.exec(content)) !== null) {
      const level = match[1].length;
      const title = match[2].trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      
      items.push({
        id,
        title,
        level
      });
    }

    setTocItems(items);
  }, [content]);

  useEffect(() => {
    const handleScroll = () => {
      const headings = tocItems.map(item => 
        document.getElementById(item.id)
      ).filter(Boolean);

      let current = '';
      for (const heading of headings) {
        if (heading && heading.getBoundingClientRect().top <= 100) {
          current = heading.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, [tocItems]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (tocItems.length === 0) {
    return null;
  }

  return (
    <div className="sticky top-4">
      <Card className="p-4">
        <h4 className="mb-3 text-sm font-medium">On this page</h4>
        <nav className="space-y-1">
          {tocItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className={`w-full justify-start text-left h-auto py-1 px-2 ${
                item.level === 2 ? 'pl-4' : item.level === 3 ? 'pl-6' : ''
              } ${
                activeId === item.id 
                  ? 'bg-accent text-accent-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => scrollToHeading(item.id)}
            >
              <span className="text-xs leading-relaxed">{item.title}</span>
            </Button>
          ))}
        </nav>
      </Card>
    </div>
  );
}