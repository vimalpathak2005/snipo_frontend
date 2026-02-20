// src/components/EmptyState.tsx
import { Link2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  type: 'no-links' | 'no-results';
  searchQuery?: string;
  onCreateLink?: () => void;
  onClearSearch?: () => void;
}

export function EmptyState({ type, searchQuery, onCreateLink, onClearSearch }: EmptyStateProps) {
  return (
    <div className="text-center py-12 px-4 border rounded-lg">
      {type === 'no-links' ? (
        <>
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Link2 className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">
            No links yet
          </h3>
          <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
            Create your first shortened link to start tracking clicks and managing your URLs.
          </p>
          <Button onClick={onCreateLink} size="lg">
            Create Your First Link
          </Button>
        </>
      ) : (
        <>
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">
            No results found
          </h3>
          <p className="text-muted-foreground mb-2">
            {searchQuery ? `No links found for "${searchQuery}"` : 'No links match your filters'}
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            Try adjusting your search or filters
          </p>
          {onClearSearch && (
            <Button variant="outline" onClick={onClearSearch}>
              Clear Search & Filters
            </Button>
          )}
        </>
      )}
    </div>
  );
}