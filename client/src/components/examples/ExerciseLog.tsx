import ExerciseLog from '../ExerciseLog';
import { User, Exercise } from '@shared/schema';

export default function ExerciseLogExample() {
  // Todo: remove mock functionality
  const mockUser: User = {
    _id: 'user_1672531200000',
    username: 'fitness_enthusiast'
  };

  const mockExercises: (Exercise & { username: string })[] = [
    {
      _id: 'ex_1',
      userId: 'user_1672531200000',
      description: 'Running in the park',
      duration: 45,
      date: 'Mon Jan 01 2024',
      username: 'fitness_enthusiast'
    },
    {
      _id: 'ex_2',
      userId: 'user_1672531200000',
      description: 'Weight training',
      duration: 60,
      date: 'Tue Jan 02 2024',
      username: 'fitness_enthusiast'
    },
    {
      _id: 'ex_3',
      userId: 'user_1672531200000',
      description: 'Yoga session',
      duration: 30,
      date: 'Wed Jan 03 2024',
      username: 'fitness_enthusiast'
    },
    {
      _id: 'ex_4',
      userId: 'different_user',
      description: 'Should not appear',
      duration: 20,
      date: 'Thu Jan 04 2024',
      username: 'other_user'
    }
  ];

  const handleClose = () => {
    console.log('Exercise log closed in example');
  };

  return (
    <ExerciseLog 
      user={mockUser}
      exercises={mockExercises}
      onClose={handleClose}
    />
  );
}