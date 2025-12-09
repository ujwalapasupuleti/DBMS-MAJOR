export type UserRole = 'ops_manager' | 'picker' | 'packer' | 'auditor';
export type OrderStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';
export type PickStatus = 'assigned' | 'in_progress' | 'completed';
export type ShipmentStatus = 'pending' | 'shipped' | 'delivered';

export interface Profile {
  id: string;
  username: string;
  role: UserRole;
  created_at: string;
}

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  address: string | null;
  created_at: string;
}

export interface Location {
  id: string;
  warehouse_id: string | null;
  code: string;
  zone: string | null;
  aisle: string | null;
  bay: string | null;
  level: string | null;
  capacity: number;
  current_quantity: number;
  created_at: string;
}

export interface SKU {
  id: string;
  code: string;
  name: string;
  description: string | null;
  unit_cost: number;
  minimum_level: number;
  created_at: string;
}

export interface Carrier {
  id: string;
  code: string;
  name: string;
  contact_info: string | null;
  created_at: string;
}

export interface Batch {
  id: string;
  sku_id: string | null;
  batch_number: string;
  received_date: string;
  expiry_date: string | null;
  quantity: number;
  created_at: string;
}

export interface InboundOrder {
  id: string;
  order_number: string;
  warehouse_id: string | null;
  status: OrderStatus;
  received_at: string | null;
  created_at: string;
}

export interface Putaway {
  id: string;
  inbound_order_id: string | null;
  batch_id: string | null;
  location_id: string | null;
  quantity: number;
  putaway_at: string | null;
  created_at: string;
}

export interface Picklist {
  id: string;
  picklist_number: string;
  warehouse_id: string | null;
  assigned_to: string | null;
  status: PickStatus;
  created_at: string;
  completed_at: string | null;
}

export interface Pick {
  id: string;
  picklist_id: string | null;
  sku_id: string | null;
  location_id: string | null;
  batch_id: string | null;
  quantity_requested: number;
  quantity_picked: number;
  picked_at: string | null;
  created_at: string;
}

export interface Pack {
  id: string;
  pack_number: string;
  picklist_id: string | null;
  packed_by: string | null;
  packed_at: string | null;
  created_at: string;
}

export interface Shipment {
  id: string;
  shipment_number: string;
  pack_id: string;
  carrier_id: string | null;
  tracking_number: string | null;
  status: ShipmentStatus;
  shipped_at: string | null;
  created_at: string;
}

export interface InventorySnapshot {
  id: string;
  sku_id: string | null;
  location_id: string | null;
  batch_id: string | null;
  on_hand: number;
  reserved: number;
  available: number;
  snapshot_at: string;
}

export interface FloorHeatmapData {
  location_id: string;
  location_code: string;
  zone: string | null;
  aisle: string | null;
  pick_count: number;
}

export interface InventoryWithDetails extends InventorySnapshot {
  sku?: SKU;
  location?: Location;
  batch?: Batch;
}

export interface PickWithDetails extends Pick {
  sku?: SKU;
  location?: Location;
  batch?: Batch;
  picklist?: Picklist;
}

export interface PicklistWithDetails extends Picklist {
  warehouse?: Warehouse;
  assigned_user?: Profile;
  picks?: PickWithDetails[];
}

export interface ShipmentWithDetails extends Shipment {
  pack?: Pack;
  carrier?: Carrier;
}
