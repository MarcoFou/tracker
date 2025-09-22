import ExerciseForm from '../ExerciseForm';
import { User, Exercise } from '@shared/schema';

export default function ExerciseFormExample() {
  // Todo: remove mock functionality
  const mockUsers: User[] = [
    { _id: '1', username: 'john_doe' },
    { _id: '2', username: 'jane_smith' },
    { _id: '3', username: 'fitness_pro' }
  ];

  const handleExerciseAdded = (exercise: Exercise & { username: string }) => {
    console.log('Exercise added in example:', exercise);
  };

  return <ExerciseForm users={mockUsers} onExerciseAdded={handleExerciseAdded} />;
}