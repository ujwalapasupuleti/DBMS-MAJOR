import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PackageCheck } from 'lucide-react';

export default function Packs() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <PackageCheck className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Pack Management</h1>
          <p className="text-muted-foreground">Manage packing operations</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Packs</CardTitle>
          <CardDescription>Packing operations management coming soon</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">This feature is under development.</p>
        </CardContent>
      </Card>
    </div>
  );
}
