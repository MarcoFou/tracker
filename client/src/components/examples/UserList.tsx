import UserList from '../UserList';
import { User } from '@shared/schema';

export default function UserListExample() {
  // Todo: remove mock functionality
  const mockUsers: User[] = [
    { _id: 'user_1672531200000', username: 'john_doe' },
    { _id: 'user_1672531200001', username: 'jane_smith' },
    { _id: 'user_1672531200002', username: 'fitness_enthusiast' }
  ];

  const handleUserSelect = (user: User) => {
    console.log('User selected in example:', user);
  };

  return (
    <UserList 
      users={mockUsers} 
      onUserSelect={handleUserSelect}
      selectedUserId="user_1672531200001"
    />
  );
}