import { useEffect, useState } from 'react';
import { getInventory, getSKUs, getLocations, getBatches } from '@/db/api';
import type { InventoryWithDetails } from '@/types/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Package, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function Inventory() {
  const [inventory, setInventory] = useState<InventoryWithDetails[]>([]);
  const [filteredInventory, setFilteredInventory] = useState<InventoryWithDetails[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInventory();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = inventory.filter(item =>
        item.sku?.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location?.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.batch?.batch_number.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredInventory(filtered);
    } else {
      setFilteredInventory(inventory);
    }
  }, [searchTerm, inventory]);

  const loadInventory = async () => {
    try {
      const data = await getInventory();
      setInventory(data);
      setFilteredInventory(data);
    } catch (error: any) {
      toast.error('Failed to load inventory');
    } finally {
      setIsLoading(false);
    }
  };

  const getAvailabilityBadge = (available: number, onHand: number) => {
    const percentage = (available / onHand) * 100;
    if (percentage === 0) return <Badge variant="destructive">Out of Stock</Badge>;
    if (percentage < 25) return <Badge className="bg-warning text-warning-foreground">Low Stock</Badge>;
    if (percentage < 50) return <Badge className="bg-chart-4 text-warning-foreground">Medium Stock</Badge>;
    return <Badge className="bg-success text-success-foreground">In Stock</Badge>;
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <Package className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Real-time inventory tracking and status</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inventory Snapshot</CardTitle>
          <CardDescription>Current inventory levels across all locations</CardDescription>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by SKU, location, or batch..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading inventory...</div>
          ) : filteredInventory.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {searchTerm ? 'No inventory found matching your search' : 'No inventory data available'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU Code</TableHead>
                    <TableHead>SKU Name</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Batch</TableHead>
                    <TableHead className="text-right">On Hand</TableHead>
                    <TableHead className="text-right">Reserved</TableHead>
                    <TableHead className="text-right">Available</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Snapshot Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.sku?.code || 'N/A'}</TableCell>
                      <TableCell>{item.sku?.name || 'N/A'}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{item.location?.code || 'N/A'}</span>
                          {item.location?.zone && (
                            <span className="text-xs text-muted-foreground">
                              Zone: {item.location.zone}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{item.batch?.batch_number || 'N/A'}</TableCell>
                      <TableCell className="text-right font-medium">{item.on_hand}</TableCell>
                      <TableCell className="text-right text-warning">{item.reserved}</TableCell>
                      <TableCell className="text-right text-success">{item.available}</TableCell>
                      <TableCell>{getAvailabilityBadge(item.available, item.on_hand)}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(item.snapshot_at).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total On Hand</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {filteredInventory.reduce((sum, item) => sum + item.on_hand, 0).toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Units</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Reserved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">
              {filteredInventory.reduce((sum, item) => sum + item.reserved, 0).toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Units</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">
              {filteredInventory.reduce((sum, item) => sum + item.available, 0).toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">Units</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
