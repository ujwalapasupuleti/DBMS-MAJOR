import { useEffect, useState } from 'react';
import { getProfiles, updateProfile } from '@/db/api';
import type { Profile, UserRole } from '@/types/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Shield, Users } from 'lucide-react';

const roleColors: Record<UserRole, string> = {
  ops_manager: 'bg-primary text-primary-foreground',
  picker: 'bg-chart-3 text-success-foreground',
  packer: 'bg-chart-2 text-secondary-foreground',
  auditor: 'bg-muted text-muted-foreground'
};

const roleLabels: Record<UserRole, string> = {
  ops_manager: 'Operations Manager',
  picker: 'Picker',
  packer: 'Packer',
  auditor: 'Auditor'
};

export default function Admin() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    try {
      const data = await getProfiles();
      setProfiles(data);
    } catch (error: any) {
      toast.error('Failed to load profiles');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleChange = async (profileId: string, newRole: UserRole) => {
    try {
      await updateProfile(profileId, { role: newRole });
      toast.success('Role updated successfully');
      loadProfiles();
    } catch (error: any) {
      toast.error('Failed to update role');
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <Shield className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground">Manage user roles and permissions</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            All Users
          </CardTitle>
          <CardDescription>
            View and manage user roles in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : profiles.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No users found</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Username</TableHead>
                  <TableHead>Current Role</TableHead>
                  <TableHead>Change Role</TableHead>
                  <TableHead>Created At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles.map((profile) => (
                  <TableRow key={profile.id}>
                    <TableCell className="font-medium">{profile.username}</TableCell>
                    <TableCell>
                      <Badge className={roleColors[profile.role]}>
                        {roleLabels[profile.role]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Select
                        value={profile.role}
                        onValueChange={(value) => handleRoleChange(profile.id, value as UserRole)}
                      >
                        <SelectTrigger className="w-[200px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ops_manager">Operations Manager</SelectItem>
                          <SelectItem value="picker">Picker</SelectItem>
                          <SelectItem value="packer">Packer</SelectItem>
                          <SelectItem value="auditor">Auditor</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(profile.created_at).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
