/*
# Insert Sample Data for Smart Warehouse System

This migration adds sample data to demonstrate the warehouse management system functionality.

## Data Included:
1. Warehouses: 2 warehouse facilities
2. Locations: 12 storage locations across warehouses
3. SKUs: 15 product items
4. Carriers: 4 shipping carriers
5. Batches: 20 inventory batches
6. Inventory Snapshots: Current inventory levels

## Purpose:
- Demonstrate system functionality
- Provide realistic test data
- Enable immediate exploration of features
*/

-- Insert Warehouses
INSERT INTO warehouses (code, name, address) VALUES
('WH-MAIN', 'Main Distribution Center', '1500 Logistics Parkway, Industrial District, CA 90001'),
('WH-EAST', 'East Coast Warehouse', '2800 Harbor Drive, Port District, NJ 07001');

-- Insert SKUs
INSERT INTO skus (code, name, description, unit_cost, minimum_level) VALUES
('SKU-ELC-001', 'Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 24.99, 50),
('SKU-ELC-002', 'Mechanical Keyboard', 'RGB backlit mechanical gaming keyboard', 89.99, 30),
('SKU-ELC-003', 'USB-C Cable 6ft', 'High-speed USB-C charging cable', 12.99, 100),
('SKU-ELC-004', 'Laptop Stand', 'Adjustable aluminum laptop stand', 45.50, 25),
('SKU-ELC-005', 'Webcam HD 1080p', 'Full HD webcam with built-in microphone', 65.00, 40),
('SKU-OFF-001', 'Office Chair', 'Ergonomic mesh office chair', 199.99, 15),
('SKU-OFF-002', 'Desk Lamp LED', 'Adjustable LED desk lamp with USB port', 34.99, 35),
('SKU-OFF-003', 'Monitor 27inch', '27-inch 4K UHD monitor', 349.99, 20),
('SKU-OFF-004', 'Desk Organizer', 'Bamboo desk organizer set', 28.50, 45),
('SKU-OFF-005', 'Whiteboard 4x3ft', 'Magnetic dry erase whiteboard', 78.99, 10),
('SKU-STO-001', 'Storage Box Large', 'Heavy-duty plastic storage container', 15.99, 60),
('SKU-STO-002', 'File Cabinet 3-Drawer', 'Metal file cabinet with lock', 125.00, 12),
('SKU-STO-003', 'Bookshelf 5-Tier', 'Wooden bookshelf unit', 89.50, 18),
('SKU-ACC-001', 'Mouse Pad XL', 'Extended gaming mouse pad', 19.99, 80),
('SKU-ACC-002', 'Cable Management Kit', 'Complete cable management solution', 22.50, 55);

-- Insert Locations (using warehouse codes to get IDs)
INSERT INTO locations (warehouse_id, code, zone, aisle, bay, level, capacity, current_quantity)
SELECT w.id, 'A-01-01-A', 'A', '01', '01', 'A', 1000, 750 FROM warehouses w WHERE w.code = 'WH-MAIN'
UNION ALL
SELECT w.id, 'A-01-02-A', 'A', '01', '02', 'A', 1000, 820 FROM warehouses w WHERE w.code = 'WH-MAIN'
UNION ALL
SELECT w.id, 'A-02-01-B', 'A', '02', '01', 'B', 1500, 1200 FROM warehouses w WHERE w.code = 'WH-MAIN'
UNION ALL
SELECT w.id, 'B-01-01-A', 'B', '01', '01', 'A', 2000, 950 FROM warehouses w WHERE w.code = 'WH-MAIN'
UNION ALL
SELECT w.id, 'B-01-02-A', 'B', '01', '02', 'A', 2000, 1650 FROM warehouses w WHERE w.code = 'WH-MAIN'
UNION ALL
SELECT w.id, 'B-02-01-C', 'B', '02', '01', 'C', 1200, 480 FROM warehouses w WHERE w.code = 'WH-MAIN'
UNION ALL
SELECT w.id, 'E-01-01-A', 'E', '01', '01', 'A', 1800, 1100 FROM warehouses w WHERE w.code = 'WH-EAST'
UNION ALL
SELECT w.id, 'E-01-02-A', 'E', '01', '02', 'A', 1800, 890 FROM warehouses w WHERE w.code = 'WH-EAST'
UNION ALL
SELECT w.id, 'E-02-01-B', 'E', '02', '01', 'B', 1000, 650 FROM warehouses w WHERE w.code = 'WH-EAST'
UNION ALL
SELECT w.id, 'F-01-01-A', 'F', '01', '01', 'A', 2500, 1850 FROM warehouses w WHERE w.code = 'WH-EAST'
UNION ALL
SELECT w.id, 'F-01-02-C', 'F', '01', '02', 'C', 1500, 720 FROM warehouses w WHERE w.code = 'WH-EAST'
UNION ALL
SELECT w.id, 'F-02-01-A', 'F', '02', '01', 'A', 1200, 380 FROM warehouses w WHERE w.code = 'WH-EAST';

-- Insert Carriers
INSERT INTO carriers (code, name, contact_info) VALUES
('FEDEX', 'FedEx Express', 'Phone: 1-800-463-3339, Email: support@fedex.com'),
('UPS', 'UPS Ground', 'Phone: 1-800-742-5877, Email: support@ups.com'),
('USPS', 'USPS Priority Mail', 'Phone: 1-800-275-8777, Email: support@usps.com'),
('DHL', 'DHL Express', 'Phone: 1-800-225-5345, Email: support@dhl.com');

-- Insert Batches
INSERT INTO batches (sku_id, batch_number, received_date, quantity)
SELECT s.id, 'BATCH-2024-001', '2024-11-15 10:30:00', 250 FROM skus s WHERE s.code = 'SKU-ELC-001'
UNION ALL
SELECT s.id, 'BATCH-2024-002', '2024-12-01 14:20:00', 180 FROM skus s WHERE s.code = 'SKU-ELC-001'
UNION ALL
SELECT s.id, 'BATCH-2024-003', '2024-11-20 09:15:00', 120 FROM skus s WHERE s.code = 'SKU-ELC-002'
UNION ALL
SELECT s.id, 'BATCH-2024-004', '2024-11-25 11:45:00', 450 FROM skus s WHERE s.code = 'SKU-ELC-003'
UNION ALL
SELECT s.id, 'BATCH-2024-005', '2024-11-28 13:00:00', 85 FROM skus s WHERE s.code = 'SKU-ELC-004'
UNION ALL
SELECT s.id, 'BATCH-2024-006', '2024-12-02 10:00:00', 95 FROM skus s WHERE s.code = 'SKU-ELC-005'
UNION ALL
SELECT s.id, 'BATCH-2024-007', '2024-11-18 15:30:00', 42 FROM skus s WHERE s.code = 'SKU-OFF-001'
UNION ALL
SELECT s.id, 'BATCH-2024-008', '2024-11-22 08:45:00', 110 FROM skus s WHERE s.code = 'SKU-OFF-002'
UNION ALL
SELECT s.id, 'BATCH-2024-009', '2024-11-30 12:15:00', 68 FROM skus s WHERE s.code = 'SKU-OFF-003'
UNION ALL
SELECT s.id, 'BATCH-2024-010', '2024-12-03 09:30:00', 135 FROM skus s WHERE s.code = 'SKU-OFF-004'
UNION ALL
SELECT s.id, 'BATCH-2024-011', '2024-11-19 14:00:00', 28 FROM skus s WHERE s.code = 'SKU-OFF-005'
UNION ALL
SELECT s.id, 'BATCH-2024-012', '2024-11-27 10:45:00', 185 FROM skus s WHERE s.code = 'SKU-STO-001'
UNION ALL
SELECT s.id, 'BATCH-2024-013', '2024-12-01 11:20:00', 35 FROM skus s WHERE s.code = 'SKU-STO-002'
UNION ALL
SELECT s.id, 'BATCH-2024-014', '2024-11-24 13:50:00', 52 FROM skus s WHERE s.code = 'SKU-STO-003'
UNION ALL
SELECT s.id, 'BATCH-2024-015', '2024-11-29 09:00:00', 220 FROM skus s WHERE s.code = 'SKU-ACC-001'
UNION ALL
SELECT s.id, 'BATCH-2024-016', '2024-12-04 15:15:00', 165 FROM skus s WHERE s.code = 'SKU-ACC-002'
UNION ALL
SELECT s.id, 'BATCH-2024-017', '2024-12-05 10:30:00', 300 FROM skus s WHERE s.code = 'SKU-ELC-003'
UNION ALL
SELECT s.id, 'BATCH-2024-018', '2024-12-06 14:45:00', 78 FROM skus s WHERE s.code = 'SKU-OFF-002'
UNION ALL
SELECT s.id, 'BATCH-2024-019', '2024-12-07 11:00:00', 145 FROM skus s WHERE s.code = 'SKU-STO-001'
UNION ALL
SELECT s.id, 'BATCH-2024-020', '2024-12-08 09:20:00', 195 FROM skus s WHERE s.code = 'SKU-ACC-001';

-- Insert Inventory Snapshots
INSERT INTO inventory_snapshot (sku_id, location_id, batch_id, on_hand, reserved, available)
SELECT 
  s.id,
  l.id,
  b.id,
  250,
  30,
  220
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ELC-001' AND l.code = 'A-01-01-A' AND b.batch_number = 'BATCH-2024-001'
UNION ALL
SELECT s.id, l.id, b.id, 180, 15, 165
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ELC-001' AND l.code = 'E-01-01-A' AND b.batch_number = 'BATCH-2024-002'
UNION ALL
SELECT s.id, l.id, b.id, 120, 25, 95
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ELC-002' AND l.code = 'A-01-02-A' AND b.batch_number = 'BATCH-2024-003'
UNION ALL
SELECT s.id, l.id, b.id, 450, 50, 400
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ELC-003' AND l.code = 'A-02-01-B' AND b.batch_number = 'BATCH-2024-004'
UNION ALL
SELECT s.id, l.id, b.id, 300, 40, 260
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ELC-003' AND l.code = 'E-01-02-A' AND b.batch_number = 'BATCH-2024-017'
UNION ALL
SELECT s.id, l.id, b.id, 85, 12, 73
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ELC-004' AND l.code = 'B-01-01-A' AND b.batch_number = 'BATCH-2024-005'
UNION ALL
SELECT s.id, l.id, b.id, 95, 18, 77
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ELC-005' AND l.code = 'B-01-02-A' AND b.batch_number = 'BATCH-2024-006'
UNION ALL
SELECT s.id, l.id, b.id, 42, 8, 34
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-OFF-001' AND l.code = 'B-02-01-C' AND b.batch_number = 'BATCH-2024-007'
UNION ALL
SELECT s.id, l.id, b.id, 110, 22, 88
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-OFF-002' AND l.code = 'E-02-01-B' AND b.batch_number = 'BATCH-2024-008'
UNION ALL
SELECT s.id, l.id, b.id, 78, 10, 68
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-OFF-002' AND l.code = 'F-01-01-A' AND b.batch_number = 'BATCH-2024-018'
UNION ALL
SELECT s.id, l.id, b.id, 68, 15, 53
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-OFF-003' AND l.code = 'F-01-02-C' AND b.batch_number = 'BATCH-2024-009'
UNION ALL
SELECT s.id, l.id, b.id, 135, 20, 115
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-OFF-004' AND l.code = 'F-02-01-A' AND b.batch_number = 'BATCH-2024-010'
UNION ALL
SELECT s.id, l.id, b.id, 28, 5, 23
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-OFF-005' AND l.code = 'A-01-01-A' AND b.batch_number = 'BATCH-2024-011'
UNION ALL
SELECT s.id, l.id, b.id, 185, 35, 150
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-STO-001' AND l.code = 'A-01-02-A' AND b.batch_number = 'BATCH-2024-012'
UNION ALL
SELECT s.id, l.id, b.id, 145, 28, 117
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-STO-001' AND l.code = 'E-01-01-A' AND b.batch_number = 'BATCH-2024-019'
UNION ALL
SELECT s.id, l.id, b.id, 35, 6, 29
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-STO-002' AND l.code = 'A-02-01-B' AND b.batch_number = 'BATCH-2024-013'
UNION ALL
SELECT s.id, l.id, b.id, 52, 9, 43
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-STO-003' AND l.code = 'B-01-01-A' AND b.batch_number = 'BATCH-2024-014'
UNION ALL
SELECT s.id, l.id, b.id, 220, 45, 175
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ACC-001' AND l.code = 'B-01-02-A' AND b.batch_number = 'BATCH-2024-015'
UNION ALL
SELECT s.id, l.id, b.id, 195, 32, 163
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ACC-001' AND l.code = 'E-01-02-A' AND b.batch_number = 'BATCH-2024-020'
UNION ALL
SELECT s.id, l.id, b.id, 165, 28, 137
FROM skus s, locations l, batches b
WHERE s.code = 'SKU-ACC-002' AND l.code = 'B-02-01-C' AND b.batch_number = 'BATCH-2024-016';