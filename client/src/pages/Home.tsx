import { useState } from 'react';
import { User, Exercise } from '@shared/schema';
import UserForm from '@/components/UserForm';
import ExerciseForm from '@/components/ExerciseForm';
import UserList from '@/components/UserList';
import ExerciseLog from '@/components/ExerciseLog';

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [exercises, setExercises] = useState<(Exercise & { username: string })[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Todo: remove mock functionality - replace with real API calls
  const handleUserCreated = (user: User) => {
    setUsers(prev => [...prev, user]);
  };

  const handleExerciseAdded = (exercise: Exercise & { username: string }) => {
    setExercises(prev => [...prev, exercise]);
  };

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
  };

  const handleCloseLog = () => {
    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Exercise Tracker
            </h1>
            <p className="text-muted-foreground">
              Track your fitness journey - Create users, log exercises, and view progress
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {selectedUser ? (
          /* Exercise Log View */
          <div className="flex justify-center">
            <ExerciseLog
              user={selectedUser}
              exercises={exercises}
              onClose={handleCloseLog}
            />
          </div>
        ) : (
          /* Main Dashboard View */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Left Column - Forms */}
            <div className="space-y-6">
              <UserForm onUserCreated={handleUserCreated} />
              <ExerciseForm users={users} onExerciseAdded={handleExerciseAdded} />
            </div>

            {/* Right Column - User List */}
            <div className="lg:col-span-2">
              <UserList
                users={users}
                onUserSelect={handleUserSelect}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-12">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-muted-foreground">
            Exercise Tracker - Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}