import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User } from '@shared/schema';
import { UserIcon } from 'lucide-react';

interface UserListProps {
  users: User[];
  onUserSelect: (user: User) => void;
  selectedUserId?: string;
}

export default function UserList({ users, onUserSelect, selectedUserId }: UserListProps) {
  if (users.length === 0) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6 text-muted-foreground">
            <UserIcon className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p>No users created yet</p>
            <p className="text-sm mt-1">Create a user to get started</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">All Users ({users.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {users.map((user) => (
            <div
              key={user._id}
              className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                selectedUserId === user._id 
                  ? 'bg-primary/10 border-primary' 
                  : 'bg-muted/30 border-border hover-elevate'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <UserIcon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium" data-testid={`text-username-${user._id}`}>
                    {user.username}
                  </p>
                  <p className="text-xs text-muted-foreground" data-testid={`text-id-${user._id}`}>
                    ID: {user._id}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                data-testid={`button-view-logs-${user._id}`}
                onClick={() => onUserSelect(user)}
              >
                View Logs
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}