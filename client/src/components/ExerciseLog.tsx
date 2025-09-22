import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { User, Exercise } from '@shared/schema';
import { Calendar, Clock, Activity, Filter, X } from 'lucide-react';

interface ExerciseLogProps {
  user: User;
  exercises: (Exercise & { username: string })[];
  onClose: () => void;
}

interface LogFilters {
  from: string;
  to: string;
  limit: string;
}

export default function ExerciseLog({ user, exercises, onClose }: ExerciseLogProps) {
  const [filters, setFilters] = useState<LogFilters>({
    from: '',
    to: '',
    limit: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Filter exercises based on the current filters
  const filteredExercises = useMemo(() => {
    let filtered = exercises.filter(exercise => exercise.userId === user._id);
    
    // Apply date filters
    if (filters.from) {
      const fromDate = new Date(filters.from);
      filtered = filtered.filter(exercise => new Date(exercise.date) >= fromDate);
    }
    
    if (filters.to) {
      const toDate = new Date(filters.to);
      filtered = filtered.filter(exercise => new Date(exercise.date) <= toDate);
    }
    
    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    // Apply limit
    if (filters.limit && parseInt(filters.limit) > 0) {
      filtered = filtered.slice(0, parseInt(filters.limit));
    }
    
    return filtered;
  }, [exercises, user._id, filters]);

  const clearFilters = () => {
    setFilters({ from: '', to: '', limit: '' });
  };

  const hasActiveFilters = filters.from || filters.to || filters.limit;

  const logData = {
    username: user.username,
    count: filteredExercises.length,
    _id: user._id,
    log: filteredExercises.map(exercise => ({
      description: exercise.description,
      duration: exercise.duration,
      date: exercise.date
    }))
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-semibold flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Exercise Log: {user.username}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              User ID: {user._id}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              data-testid="button-toggle-filters"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button
              variant="ghost"
              size="sm"
              data-testid="button-close-log"
              onClick={onClose}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {showFilters && (
          <Card>
            <CardContent className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="from-date" className="text-sm font-medium">
                    From Date
                  </Label>
                  <Input
                    id="from-date"
                    data-testid="input-from-date"
                    type="date"
                    value={filters.from}
                    onChange={(e) => setFilters(prev => ({ ...prev, from: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="to-date" className="text-sm font-medium">
                    To Date
                  </Label>
                  <Input
                    id="to-date"
                    data-testid="input-to-date"
                    type="date"
                    value={filters.to}
                    onChange={(e) => setFilters(prev => ({ ...prev, to: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="limit" className="text-sm font-medium">
                    Limit Results
                  </Label>
                  <Input
                    id="limit"
                    data-testid="input-limit"
                    type="number"
                    placeholder="10"
                    min="1"
                    value={filters.limit}
                    onChange={(e) => setFilters(prev => ({ ...prev, limit: e.target.value }))}
                  />
                </div>
              </div>
              {hasActiveFilters && (
                <div className="mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    data-testid="button-clear-filters"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-sm">
            <span data-testid="text-exercise-count">
              {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''}
            </span>
          </Badge>
          {hasActiveFilters && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="w-4 h-4" />
              Filtered results
            </div>
          )}
        </div>

        {filteredExercises.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Activity className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p>No exercises found</p>
            {hasActiveFilters ? (
              <p className="text-sm mt-1">Try adjusting your filters</p>
            ) : (
              <p className="text-sm mt-1">Add some exercises to see them here</p>
            )}
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredExercises.map((exercise, index) => (
              <Card key={`${exercise._id}-${index}`} className="border border-border">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h4 
                        className="font-medium text-foreground"
                        data-testid={`text-exercise-description-${index}`}
                      >
                        {exercise.description}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span data-testid={`text-exercise-duration-${index}`}>
                            {exercise.duration} min
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span data-testid={`text-exercise-date-${index}`}>
                            {exercise.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* JSON Output Display */}
        <Card className="mt-6 bg-muted/30">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              API Response Format
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre 
              className="text-xs font-mono bg-background p-3 rounded border overflow-x-auto"
              data-testid="json-log-response"
            >
              {JSON.stringify(logData, null, 2)}
            </pre>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}