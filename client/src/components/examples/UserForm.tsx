import UserForm from '../UserForm';
import { User } from '@shared/schema';

export default function UserFormExample() {
  const handleUserCreated = (user: User) => {
    console.log('User created in example:', user);
  };

  return <UserForm onUserCreated={handleUserCreated} />;
}