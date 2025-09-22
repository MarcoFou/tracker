import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Exercise } from '@shared/schema';

interface ExerciseFormProps {
  users: User[];
  onExerciseAdded: (exercise: Exercise & { username: string }) => void;
}

export default function ExerciseForm({ users, onExerciseAdded }: ExerciseFormProps) {
  const [selectedUserId, setSelectedUserId] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [date, setDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !description.trim() || !duration) return;

    setIsLoading(true);

    const selectedUser = users.find(u => u._id === selectedUserId);
    
    // Use current date if no date provided, format as required
    const exerciseDate = date || new Date().toDateString();
    
    setTimeout(() => {
      const newExercise: Exercise & { username: string } = {
        _id: `exercise_${Date.now()}`,
        userId: selectedUserId,
        description: description.trim(),
        duration: parseInt(duration),
        date: exerciseDate,
        username: selectedUser?.username || ''
      };
      
      onExerciseAdded(newExercise);
      
      // Reset form
      setDescription('');
      setDuration('');
      setDate('');
      setIsLoading(false);
      
      console.log('Exercise added:', newExercise);
    }, 500);
  };

  const formatDateForInput = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toISOString().split('T')[0];
  };

  const handleDateChange = (value: string) => {
    if (value) {
      const date = new Date(value);
      setDate(date.toDateString());
    } else {
      setDate('');
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Add Exercise</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="user-select" className="text-sm font-medium">
              Select User
            </Label>
            <Select value={selectedUserId} onValueChange={setSelectedUserId}>
              <SelectTrigger data-testid="select-user">
                <SelectValue placeholder="Choose a user" />
              </SelectTrigger>
              <SelectContent>
                {users.map((user) => (
                  <SelectItem key={user._id} value={user._id}>
                    {user.username}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Description
            </Label>
            <Input
              id="description"
              data-testid="input-description"
              type="text"
              placeholder="e.g., Running, Push-ups"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration" className="text-sm font-medium">
              Duration (minutes)
            </Label>
            <Input
              id="duration"
              data-testid="input-duration"
              type="number"
              placeholder="30"
              min="1"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-sm font-medium">
              Date (optional)
            </Label>
            <Input
              id="date"
              data-testid="input-date"
              type="date"
              value={formatDateForInput(date)}
              onChange={(e) => handleDateChange(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <Button 
            type="submit"
            data-testid="button-add-exercise"
            disabled={isLoading || !selectedUserId || !description.trim() || !duration}
            className="w-full"
          >
            {isLoading ? 'Adding...' : 'Add Exercise'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}