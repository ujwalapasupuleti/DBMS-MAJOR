import { useEffect, useState } from 'react';
import { getPicklists, getPicklist, updatePicklist, updatePick } from '@/db/api';
import type { PicklistWithDetails, PickStatus } from '@/types/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ClipboardList, Eye, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const statusColors: Record<PickStatus, string> = {
  assigned: 'bg-muted text-muted-foreground',
  in_progress: 'bg-chart-4 text-warning-foreground',
  completed: 'bg-success text-success-foreground'
};

export default function Picklists() {
  const [picklists, setPicklists] = useState<PicklistWithDetails[]>([]);
  const [selectedPicklist, setSelectedPicklist] = useState<PicklistWithDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    loadPicklists();
  }, []);

  const loadPicklists = async () => {
    try {
      const data = await getPicklists();
      setPicklists(data);
    } catch (error: any) {
      toast.error('Failed to load picklists');
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = async (picklistId: string) => {
    try {
      const data = await getPicklist(picklistId);
      setSelectedPicklist(data);
      setIsDialogOpen(true);
    } catch (error: any) {
      toast.error('Failed to load picklist details');
    }
  };

  const handleCompletePick = async (pickId: string) => {
    if (!selectedPicklist) return;

    try {
      const pick = selectedPicklist.picks?.find(p => p.id === pickId);
      if (!pick) return;

      await updatePick(pickId, {
        quantity_picked: pick.quantity_requested,
        picked_at: new Date().toISOString()
      });

      toast.success('Pick completed');
      
      const updatedPicklist = await getPicklist(selectedPicklist.id);
      setSelectedPicklist(updatedPicklist);
      loadPicklists();
    } catch (error: any) {
      toast.error('Failed to complete pick');
    }
  };

  const handleCompletePicklist = async (picklistId: string) => {
    try {
      await updatePicklist(picklistId, {
        status: 'completed',
        completed_at: new Date().toISOString()
      });

      toast.success('Picklist completed');
      setIsDialogOpen(false);
      loadPicklists();
    } catch (error: any) {
      toast.error('Failed to complete picklist');
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <ClipboardList className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Picklist Management</h1>
          <p className="text-muted-foreground">View and manage pick orders</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Picklists</CardTitle>
          <CardDescription>View all pick orders and their status</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : picklists.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No picklists found</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Picklist Number</TableHead>
                  <TableHead>Warehouse</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {picklists.map((picklist) => (
                  <TableRow key={picklist.id}>
                    <TableCell className="font-medium">{picklist.picklist_number}</TableCell>
                    <TableCell>{picklist.warehouse?.name || 'N/A'}</TableCell>
                    <TableCell>{picklist.assigned_user?.username || 'Unassigned'}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[picklist.status]}>
                        {picklist.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(picklist.created_at).toLocaleDateString()}</TableCell>
                    <TableCell>
                      {picklist.completed_at ? new Date(picklist.completed_at).toLocaleDateString() : '-'}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetails(picklist.id)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Picklist Details</DialogTitle>
            <DialogDescription>
              {selectedPicklist?.picklist_number} - {selectedPicklist?.status}
            </DialogDescription>
          </DialogHeader>
          {selectedPicklist && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Warehouse</div>
                  <div className="font-medium">{selectedPicklist.warehouse?.name || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Assigned To</div>
                  <div className="font-medium">{selectedPicklist.assigned_user?.username || 'Unassigned'}</div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Pick Items</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>SKU</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Batch</TableHead>
                      <TableHead className="text-right">Requested</TableHead>
                      <TableHead className="text-right">Picked</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedPicklist.picks?.map((pick) => (
                      <TableRow key={pick.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">{pick.sku?.code}</span>
                            <span className="text-xs text-muted-foreground">{pick.sku?.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{pick.location?.code}</TableCell>
                        <TableCell>{pick.batch?.batch_number}</TableCell>
                        <TableCell className="text-right">{pick.quantity_requested}</TableCell>
                        <TableCell className="text-right">
                          <span className={pick.quantity_picked === pick.quantity_requested ? 'text-success' : 'text-warning'}>
                            {pick.quantity_picked}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {pick.quantity_picked < pick.quantity_requested && (
                            <Button
                              size="sm"
                              onClick={() => handleCompletePick(pick.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Complete
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {selectedPicklist.status !== 'completed' && (
                <div className="flex justify-end">
                  <Button onClick={() => handleCompletePicklist(selectedPicklist.id)}>
                    Complete Picklist
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
