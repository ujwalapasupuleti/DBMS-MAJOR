import { supabase } from './supabase';
import type {
  Profile,
  Warehouse,
  Location,
  SKU,
  Carrier,
  Batch,
  InboundOrder,
  Putaway,
  Picklist,
  Pick,
  Pack,
  Shipment,
  InventorySnapshot,
  FloorHeatmapData,
  PicklistWithDetails,
  PickWithDetails,
  ShipmentWithDetails,
  InventoryWithDetails
} from '@/types/types';

// Profile APIs
export const getProfiles = async (): Promise<Profile[]> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getProfile = async (id: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateProfile = async (id: string, updates: Partial<Profile>): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Warehouse APIs
export const getWarehouses = async (): Promise<Warehouse[]> => {
  const { data, error } = await supabase
    .from('warehouses')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createWarehouse = async (warehouse: Omit<Warehouse, 'id' | 'created_at'>): Promise<Warehouse | null> => {
  const { data, error } = await supabase
    .from('warehouses')
    .insert(warehouse)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateWarehouse = async (id: string, updates: Partial<Warehouse>): Promise<Warehouse | null> => {
  const { data, error } = await supabase
    .from('warehouses')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteWarehouse = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('warehouses')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// Location APIs
export const getLocations = async (warehouseId?: string): Promise<Location[]> => {
  let query = supabase
    .from('locations')
    .select('*')
    .order('code', { ascending: true });
  
  if (warehouseId) {
    query = query.eq('warehouse_id', warehouseId);
  }
  
  const { data, error } = await query;
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createLocation = async (location: Omit<Location, 'id' | 'created_at'>): Promise<Location | null> => {
  const { data, error } = await supabase
    .from('locations')
    .insert(location)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateLocation = async (id: string, updates: Partial<Location>): Promise<Location | null> => {
  const { data, error } = await supabase
    .from('locations')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteLocation = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('locations')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// SKU APIs
export const getSKUs = async (): Promise<SKU[]> => {
  const { data, error } = await supabase
    .from('skus')
    .select('*')
    .order('code', { ascending: true });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createSKU = async (sku: Omit<SKU, 'id' | 'created_at'>): Promise<SKU | null> => {
  const { data, error } = await supabase
    .from('skus')
    .insert(sku)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateSKU = async (id: string, updates: Partial<SKU>): Promise<SKU | null> => {
  const { data, error } = await supabase
    .from('skus')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteSKU = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('skus')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// Carrier APIs
export const getCarriers = async (): Promise<Carrier[]> => {
  const { data, error } = await supabase
    .from('carriers')
    .select('*')
    .order('code', { ascending: true });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createCarrier = async (carrier: Omit<Carrier, 'id' | 'created_at'>): Promise<Carrier | null> => {
  const { data, error } = await supabase
    .from('carriers')
    .insert(carrier)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateCarrier = async (id: string, updates: Partial<Carrier>): Promise<Carrier | null> => {
  const { data, error } = await supabase
    .from('carriers')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const deleteCarrier = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('carriers')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
};

// Batch APIs
export const getBatches = async (): Promise<Batch[]> => {
  const { data, error } = await supabase
    .from('batches')
    .select('*')
    .order('received_date', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createBatch = async (batch: Omit<Batch, 'id' | 'created_at'>): Promise<Batch | null> => {
  const { data, error } = await supabase
    .from('batches')
    .insert(batch)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Inbound Order APIs
export const getInboundOrders = async (): Promise<InboundOrder[]> => {
  const { data, error } = await supabase
    .from('inbound_orders')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createInboundOrder = async (order: Omit<InboundOrder, 'id' | 'created_at'>): Promise<InboundOrder | null> => {
  const { data, error } = await supabase
    .from('inbound_orders')
    .insert(order)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateInboundOrder = async (id: string, updates: Partial<InboundOrder>): Promise<InboundOrder | null> => {
  const { data, error } = await supabase
    .from('inbound_orders')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Putaway APIs
export const getPutaways = async (): Promise<Putaway[]> => {
  const { data, error } = await supabase
    .from('putaway')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createPutaway = async (putaway: Omit<Putaway, 'id' | 'created_at'>): Promise<Putaway | null> => {
  const { data, error } = await supabase
    .from('putaway')
    .insert(putaway)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Picklist APIs
export const getPicklists = async (): Promise<PicklistWithDetails[]> => {
  const { data, error } = await supabase
    .from('picklists')
    .select(`
      *,
      warehouse:warehouses(*),
      assigned_user:profiles(*)
    `)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getPicklist = async (id: string): Promise<PicklistWithDetails | null> => {
  const { data, error } = await supabase
    .from('picklists')
    .select(`
      *,
      warehouse:warehouses(*),
      assigned_user:profiles(*),
      picks(
        *,
        sku:skus(*),
        location:locations(*),
        batch:batches(*)
      )
    `)
    .eq('id', id)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const createPicklist = async (picklist: Omit<Picklist, 'id' | 'created_at' | 'completed_at'>): Promise<Picklist | null> => {
  const { data, error } = await supabase
    .from('picklists')
    .insert(picklist)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updatePicklist = async (id: string, updates: Partial<Picklist>): Promise<Picklist | null> => {
  const { data, error } = await supabase
    .from('picklists')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Pick APIs
export const getPicks = async (picklistId?: string): Promise<PickWithDetails[]> => {
  let query = supabase
    .from('picks')
    .select(`
      *,
      sku:skus(*),
      location:locations(*),
      batch:batches(*),
      picklist:picklists(*)
    `)
    .order('created_at', { ascending: false });
  
  if (picklistId) {
    query = query.eq('picklist_id', picklistId);
  }
  
  const { data, error } = await query;
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createPick = async (pick: Omit<Pick, 'id' | 'created_at' | 'picked_at'>): Promise<Pick | null> => {
  const { data, error } = await supabase
    .from('picks')
    .insert(pick)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updatePick = async (id: string, updates: Partial<Pick>): Promise<Pick | null> => {
  const { data, error } = await supabase
    .from('picks')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const incrementPickQuantity = async (pickId: string, quantity: number): Promise<{ success: boolean; error?: string }> => {
  const { data, error } = await supabase.rpc('increment_pick_quantity', {
    p_pick_id: pickId,
    p_quantity: quantity
  });
  
  if (error) throw error;
  return data;
};

// Pack APIs
export const getPacks = async (): Promise<Pack[]> => {
  const { data, error } = await supabase
    .from('packs')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createPack = async (pack: Omit<Pack, 'id' | 'created_at'>): Promise<Pack | null> => {
  const { data, error } = await supabase
    .from('packs')
    .insert(pack)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Shipment APIs
export const getShipments = async (): Promise<ShipmentWithDetails[]> => {
  const { data, error } = await supabase
    .from('shipments')
    .select(`
      *,
      pack:packs(*),
      carrier:carriers(*)
    `)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createShipment = async (shipment: Omit<Shipment, 'id' | 'created_at'>): Promise<Shipment | null> => {
  const { data, error } = await supabase
    .from('shipments')
    .insert(shipment)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateShipment = async (id: string, updates: Partial<Shipment>): Promise<Shipment | null> => {
  const { data, error } = await supabase
    .from('shipments')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Inventory APIs
export const getInventory = async (): Promise<InventoryWithDetails[]> => {
  const { data, error } = await supabase
    .from('inventory_snapshot')
    .select(`
      *,
      sku:skus(*),
      location:locations(*),
      batch:batches(*)
    `)
    .order('snapshot_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const createInventorySnapshot = async (snapshot: Omit<InventorySnapshot, 'id' | 'snapshot_at'>): Promise<InventorySnapshot | null> => {
  const { data, error } = await supabase
    .from('inventory_snapshot')
    .insert(snapshot)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

// Analytics APIs
export const getFloorHeatmap = async (): Promise<FloorHeatmapData[]> => {
  const { data, error } = await supabase
    .from('vw_floor_heatmap_data')
    .select('*')
    .order('pick_count', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getStockouts = async (): Promise<InventoryWithDetails[]> => {
  const { data, error } = await supabase
    .from('inventory_snapshot')
    .select(`
      *,
      sku:skus(*),
      location:locations(*),
      batch:batches(*)
    `)
    .eq('available', 0)
    .gte('snapshot_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())
    .order('snapshot_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getReplenishmentCandidates = async (): Promise<SKU[]> => {
  const { data, error } = await supabase
    .from('skus')
    .select(`
      *,
      inventory:inventory_snapshot(on_hand, available)
    `)
    .order('code', { ascending: true });
  
  if (error) throw error;
  
  const candidates = (Array.isArray(data) ? data : []).filter((sku: any) => {
    const totalAvailable = sku.inventory?.reduce((sum: number, inv: any) => sum + (inv.available || 0), 0) || 0;
    return totalAvailable < sku.minimum_level;
  });
  
  return candidates;
};

export const getLocationUtilization = async (): Promise<Location[]> => {
  const { data, error } = await supabase
    .from('locations')
    .select('*')
    .order('id', { ascending: true });
  
  if (error) throw error;
  
  const nearCapacity = (Array.isArray(data) ? data : []).filter((loc: Location) => {
    const utilization = (loc.current_quantity / loc.capacity) * 100;
    return utilization >= 90;
  });
  
  return nearCapacity;
};
