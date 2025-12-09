import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck } from 'lucide-react';

export default function Carriers() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <Truck className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Carrier Management</h1>
          <p className="text-muted-foreground">Manage shipping carriers</p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Carriers</CardTitle>
          <CardDescription>Shipping carrier management coming soon</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">This feature is under development.</p>
        </CardContent>
      </Card>
    </div>
  );
}
