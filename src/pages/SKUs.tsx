import { useEffect, useState } from 'react';
import { getSKUs, createSKU, updateSKU, deleteSKU } from '@/db/api';
import type { SKU } from '@/types/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Package, Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const skuSchema = z.object({
  code: z.string().min(1, 'Code is required'),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  unit_cost: z.string().min(0, 'Unit cost must be positive'),
  minimum_level: z.string().min(0, 'Minimum level must be non-negative')
});

type SKUFormData = z.infer<typeof skuSchema>;

export default function SKUs() {
  const [skus, setSkus] = useState<SKU[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSKU, setEditingSKU] = useState<SKU | null>(null);

  const form = useForm<SKUFormData>({
    resolver: zodResolver(skuSchema),
    defaultValues: {
      code: '',
      name: '',
      description: '',
      unit_cost: '0',
      minimum_level: '0'
    }
  });

  useEffect(() => {
    loadSKUs();
  }, []);

  const loadSKUs = async () => {
    try {
      const data = await getSKUs();
      setSkus(data);
    } catch (error: any) {
      toast.error('Failed to load SKUs');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: SKUFormData) => {
    try {
      const skuData = {
        code: data.code,
        name: data.name,
        description: data.description || null,
        unit_cost: parseFloat(data.unit_cost),
        minimum_level: parseFloat(data.minimum_level)
      };

      if (editingSKU) {
        await updateSKU(editingSKU.id, skuData);
        toast.success('SKU updated successfully');
      } else {
        await createSKU(skuData);
        toast.success('SKU created successfully');
      }

      setIsDialogOpen(false);
      setEditingSKU(null);
      form.reset();
      loadSKUs();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save SKU');
    }
  };

  const handleEdit = (sku: SKU) => {
    setEditingSKU(sku);
    form.reset({
      code: sku.code,
      name: sku.name,
      description: sku.description || '',
      unit_cost: sku.unit_cost.toString(),
      minimum_level: sku.minimum_level.toString()
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this SKU?')) return;

    try {
      await deleteSKU(id);
      toast.success('SKU deleted successfully');
      loadSKUs();
    } catch (error: any) {
      toast.error('Failed to delete SKU');
    }
  };

  const handleDialogClose = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setEditingSKU(null);
      form.reset();
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <Package className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">SKU Management</h1>
            <p className="text-muted-foreground">Manage stock keeping units</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={handleDialogClose}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add SKU
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingSKU ? 'Edit SKU' : 'Add New SKU'}</DialogTitle>
              <DialogDescription>
                {editingSKU ? 'Update SKU information' : 'Create a new stock keeping unit'}
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>SKU Code</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="SKU-001" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Product name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} placeholder="Product description" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="unit_cost"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Unit Cost</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" step="0.01" min="0" placeholder="0.00" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="minimum_level"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Minimum Level</FormLabel>
                      <FormControl>
                        <Input {...field} type="number" step="1" min="0" placeholder="0" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => handleDialogClose(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingSKU ? 'Update' : 'Create'}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All SKUs</CardTitle>
          <CardDescription>View and manage all stock keeping units</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading...</div>
          ) : skus.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No SKUs found</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Unit Cost</TableHead>
                  <TableHead className="text-right">Min Level</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {skus.map((sku) => (
                  <TableRow key={sku.id}>
                    <TableCell className="font-medium">{sku.code}</TableCell>
                    <TableCell>{sku.name}</TableCell>
                    <TableCell className="max-w-xs truncate">{sku.description || '-'}</TableCell>
                    <TableCell className="text-right">${sku.unit_cost.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{sku.minimum_level}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(sku)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(sku.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
