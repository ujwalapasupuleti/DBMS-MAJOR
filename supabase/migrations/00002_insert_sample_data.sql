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
7. Picklists: 3 sample pick orders

## Purpose:
- Demonstrate system functionality
- Provide realistic test data
- Enable immediate exploration of features
*/

-- Insert Warehouses
INSERT INTO warehouses (id, code, name, address) VALUES
('11111111-1111-1111-1111-111111111111', 'WH-MAIN', 'Main Distribution Center', '1500 Logistics Parkway, Industrial District, CA 90001'),
('22222222-2222-2222-2222-222222222222', 'WH-EAST', 'East Coast Warehouse', '2800 Harbor Drive, Port District, NJ 07001');

-- Insert Locations
INSERT INTO locations (id, warehouse_id, code, zone, aisle, bay, level, capacity, current_quantity) VALUES
('a1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'A-01-01-A', 'A', '01', '01', 'A', 1000, 750),
('a2222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'A-01-02-A', 'A', '01', '02', 'A', 1000, 820),
('a3333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'A-02-01-B', 'A', '02', '01', 'B', 1500, 1200),
('a4444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'B-01-01-A', 'B', '01', '01', 'A', 2000, 950),
('a5555555-5555-5555-5555-555555555555', '11111111-1111-1111-1111-111111111111', 'B-01-02-A', 'B', '01', '02', 'A', 2000, 1650),
('a6666666-6666-6666-6666-666666666666', '11111111-1111-1111-1111-111111111111', 'B-02-01-C', 'B', '02', '01', 'C', 1200, 480),
('a7777777-7777-7777-7777-777777777777', '22222222-2222-2222-2222-222222222222', 'E-01-01-A', 'E', '01', '01', 'A', 1800, 1100),
('a8888888-8888-8888-8888-888888888888', '22222222-2222-2222-2222-222222222222', 'E-01-02-A', 'E', '01', '02', 'A', 1800, 890),
('a9999999-9999-9999-9999-999999999999', '22222222-2222-2222-2222-222222222222', 'E-02-01-B', 'E', '02', '01', 'B', 1000, 650),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', 'F-01-01-A', 'F', '01', '01', 'A', 2500, 1850),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'F-01-02-C', 'F', '01', '02', 'C', 1500, 720),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 'F-02-01-A', 'F', '02', '01', 'A', 1200, 380);

-- Insert SKUs
INSERT INTO skus (id, code, name, description, unit_cost, minimum_level) VALUES
('s1111111-1111-1111-1111-111111111111', 'SKU-ELC-001', 'Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 24.99, 50),
('s2222222-2222-2222-2222-222222222222', 'SKU-ELC-002', 'Mechanical Keyboard', 'RGB backlit mechanical gaming keyboard', 89.99, 30),
('s3333333-3333-3333-3333-333333333333', 'SKU-ELC-003', 'USB-C Cable 6ft', 'High-speed USB-C charging cable', 12.99, 100),
('s4444444-4444-4444-4444-444444444444', 'SKU-ELC-004', 'Laptop Stand', 'Adjustable aluminum laptop stand', 45.50, 25),
('s5555555-5555-5555-5555-555555555555', 'SKU-ELC-005', 'Webcam HD 1080p', 'Full HD webcam with built-in microphone', 65.00, 40),
('s6666666-6666-6666-6666-666666666666', 'SKU-OFF-001', 'Office Chair', 'Ergonomic mesh office chair', 199.99, 15),
('s7777777-7777-7777-7777-777777777777', 'SKU-OFF-002', 'Desk Lamp LED', 'Adjustable LED desk lamp with USB port', 34.99, 35),
('s8888888-8888-8888-8888-888888888888', 'SKU-OFF-003', 'Monitor 27inch', '27-inch 4K UHD monitor', 349.99, 20),
('s9999999-9999-9999-9999-999999999999', 'SKU-OFF-004', 'Desk Organizer', 'Bamboo desk organizer set', 28.50, 45),
('ssssssss-ssss-ssss-ssss-ssssssssssss', 'SKU-OFF-005', 'Whiteboard 4x3ft', 'Magnetic dry erase whiteboard', 78.99, 10),
('sttttttt-tttt-tttt-tttt-tttttttttttt', 'SKU-STO-001', 'Storage Box Large', 'Heavy-duty plastic storage container', 15.99, 60),
('suuuuuuu-uuuu-uuuu-uuuu-uuuuuuuuuuuu', 'SKU-STO-002', 'File Cabinet 3-Drawer', 'Metal file cabinet with lock', 125.00, 12),
('svvvvvvv-vvvv-vvvv-vvvv-vvvvvvvvvvvv', 'SKU-STO-003', 'Bookshelf 5-Tier', 'Wooden bookshelf unit', 89.50, 18),
('swwwwwww-wwww-wwww-wwww-wwwwwwwwwwww', 'SKU-ACC-001', 'Mouse Pad XL', 'Extended gaming mouse pad', 19.99, 80),
('sxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', 'SKU-ACC-002', 'Cable Management Kit', 'Complete cable management solution', 22.50, 55);

-- Insert Carriers
INSERT INTO carriers (id, code, name, contact_info) VALUES
('c1111111-1111-1111-1111-111111111111', 'FEDEX', 'FedEx Express', 'Phone: 1-800-463-3339, Email: support@fedex.com'),
('c2222222-2222-2222-2222-222222222222', 'UPS', 'UPS Ground', 'Phone: 1-800-742-5877, Email: support@ups.com'),
('c3333333-3333-3333-3333-333333333333', 'USPS', 'USPS Priority Mail', 'Phone: 1-800-275-8777, Email: support@usps.com'),
('c4444444-4444-4444-4444-444444444444', 'DHL', 'DHL Express', 'Phone: 1-800-225-5345, Email: support@dhl.com');

-- Insert Batches
INSERT INTO batches (id, sku_id, batch_number, received_date, expiry_date, quantity) VALUES
('b1111111-1111-1111-1111-111111111111', 's1111111-1111-1111-1111-111111111111', 'BATCH-2024-001', '2024-11-15 10:30:00', NULL, 250),
('b2222222-2222-2222-2222-222222222222', 's1111111-1111-1111-1111-111111111111', 'BATCH-2024-002', '2024-12-01 14:20:00', NULL, 180),
('b3333333-3333-3333-3333-333333333333', 's2222222-2222-2222-2222-222222222222', 'BATCH-2024-003', '2024-11-20 09:15:00', NULL, 120),
('b4444444-4444-4444-4444-444444444444', 's3333333-3333-3333-3333-333333333333', 'BATCH-2024-004', '2024-11-25 11:45:00', NULL, 450),
('b5555555-5555-5555-5555-555555555555', 's4444444-4444-4444-4444-444444444444', 'BATCH-2024-005', '2024-11-28 13:00:00', NULL, 85),
('b6666666-6666-6666-6666-666666666666', 's5555555-5555-5555-5555-555555555555', 'BATCH-2024-006', '2024-12-02 10:00:00', NULL, 95),
('b7777777-7777-7777-7777-777777777777', 's6666666-6666-6666-6666-666666666666', 'BATCH-2024-007', '2024-11-18 15:30:00', NULL, 42),
('b8888888-8888-8888-8888-888888888888', 's7777777-7777-7777-7777-777777777777', 'BATCH-2024-008', '2024-11-22 08:45:00', NULL, 110),
('b9999999-9999-9999-9999-999999999999', 's8888888-8888-8888-8888-888888888888', 'BATCH-2024-009', '2024-11-30 12:15:00', NULL, 68),
('baaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 's9999999-9999-9999-9999-999999999999', 'BATCH-2024-010', '2024-12-03 09:30:00', NULL, 135),
('bbbbbbbb-1111-1111-1111-111111111111', 'ssssssss-ssss-ssss-ssss-ssssssssssss', 'BATCH-2024-011', '2024-11-19 14:00:00', NULL, 28),
('bcccccccc-2222-2222-2222-222222222222', 'sttttttt-tttt-tttt-tttt-tttttttttttt', 'BATCH-2024-012', '2024-11-27 10:45:00', NULL, 185),
('bdddddddd-3333-3333-3333-333333333333', 'suuuuuuu-uuuu-uuuu-uuuu-uuuuuuuuuuuu', 'BATCH-2024-013', '2024-12-01 11:20:00', NULL, 35),
('beeeeeeee-4444-4444-4444-444444444444', 'svvvvvvv-vvvv-vvvv-vvvv-vvvvvvvvvvvv', 'BATCH-2024-014', '2024-11-24 13:50:00', NULL, 52),
('bffffffff-5555-5555-5555-555555555555', 'swwwwwww-wwww-wwww-wwww-wwwwwwwwwwww', 'BATCH-2024-015', '2024-11-29 09:00:00', NULL, 220),
('bgggggggg-6666-6666-6666-666666666666', 'sxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', 'BATCH-2024-016', '2024-12-04 15:15:00', NULL, 165),
('bhhhhhhhh-7777-7777-7777-777777777777', 's3333333-3333-3333-3333-333333333333', 'BATCH-2024-017', '2024-12-05 10:30:00', NULL, 300),
('biiiiiiii-8888-8888-8888-888888888888', 's7777777-7777-7777-7777-777777777777', 'BATCH-2024-018', '2024-12-06 14:45:00', NULL, 78),
('bjjjjjjjj-9999-9999-9999-999999999999', 'sttttttt-tttt-tttt-tttt-tttttttttttt', 'BATCH-2024-019', '2024-12-07 11:00:00', NULL, 145),
('bkkkkkkkk-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'swwwwwww-wwww-wwww-wwww-wwwwwwwwwwww', 'BATCH-2024-020', '2024-12-08 09:20:00', NULL, 195);

-- Insert Inventory Snapshots
INSERT INTO inventory_snapshot (sku_id, location_id, batch_id, on_hand, reserved, available) VALUES
('s1111111-1111-1111-1111-111111111111', 'a1111111-1111-1111-1111-111111111111', 'b1111111-1111-1111-1111-111111111111', 250, 30, 220),
('s1111111-1111-1111-1111-111111111111', 'a7777777-7777-7777-7777-777777777777', 'b2222222-2222-2222-2222-222222222222', 180, 15, 165),
('s2222222-2222-2222-2222-222222222222', 'a2222222-2222-2222-2222-222222222222', 'b3333333-3333-3333-3333-333333333333', 120, 25, 95),
('s3333333-3333-3333-3333-333333333333', 'a3333333-3333-3333-3333-333333333333', 'b4444444-4444-4444-4444-444444444444', 450, 50, 400),
('s3333333-3333-3333-3333-333333333333', 'a8888888-8888-8888-8888-888888888888', 'bhhhhhhhh-7777-7777-7777-777777777777', 300, 40, 260),
('s4444444-4444-4444-4444-444444444444', 'a4444444-4444-4444-4444-444444444444', 'b5555555-5555-5555-5555-555555555555', 85, 12, 73),
('s5555555-5555-5555-5555-555555555555', 'a5555555-5555-5555-5555-555555555555', 'b6666666-6666-6666-6666-666666666666', 95, 18, 77),
('s6666666-6666-6666-6666-666666666666', 'a6666666-6666-6666-6666-666666666666', 'b7777777-7777-7777-7777-777777777777', 42, 8, 34),
('s7777777-7777-7777-7777-777777777777', 'a9999999-9999-9999-9999-999999999999', 'b8888888-8888-8888-8888-888888888888', 110, 22, 88),
('s7777777-7777-7777-7777-777777777777', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'biiiiiiii-8888-8888-8888-888888888888', 78, 10, 68),
('s8888888-8888-8888-8888-888888888888', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'b9999999-9999-9999-9999-999999999999', 68, 15, 53),
('s9999999-9999-9999-9999-999999999999', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'baaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 135, 20, 115),
('ssssssss-ssss-ssss-ssss-ssssssssssss', 'a1111111-1111-1111-1111-111111111111', 'bbbbbbbb-1111-1111-1111-111111111111', 28, 5, 23),
('sttttttt-tttt-tttt-tttt-tttttttttttt', 'a2222222-2222-2222-2222-222222222222', 'bcccccccc-2222-2222-2222-222222222222', 185, 35, 150),
('sttttttt-tttt-tttt-tttt-tttttttttttt', 'a7777777-7777-7777-7777-777777777777', 'bjjjjjjjj-9999-9999-9999-999999999999', 145, 28, 117),
('suuuuuuu-uuuu-uuuu-uuuu-uuuuuuuuuuuu', 'a3333333-3333-3333-3333-333333333333', 'bdddddddd-3333-3333-3333-333333333333', 35, 6, 29),
('svvvvvvv-vvvv-vvvv-vvvv-vvvvvvvvvvvv', 'a4444444-4444-4444-4444-444444444444', 'beeeeeeee-4444-4444-4444-444444444444', 52, 9, 43),
('swwwwwww-wwww-wwww-wwww-wwwwwwwwwwww', 'a5555555-5555-5555-5555-555555555555', 'bffffffff-5555-5555-5555-555555555555', 220, 45, 175),
('swwwwwww-wwww-wwww-wwww-wwwwwwwwwwww', 'a8888888-8888-8888-8888-888888888888', 'bkkkkkkkk-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 195, 32, 163),
('sxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx', 'a6666666-6666-6666-6666-666666666666', 'bgggggggg-6666-6666-6666-666666666666', 165, 28, 137);