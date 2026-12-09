-- Select your existing Rajdhara database in phpMyAdmin before importing.
-- Run rajdhara_masale.sql first if the categories and products tables are missing.
-- Prices are examples in INR. Set actual prices and stock in Admin > Products.
-- Re-importing keeps edits to existing categories and products.

SET NAMES utf8mb4;
START TRANSACTION;

INSERT INTO categories (name, product_type, description, image) VALUES
  ('Ground Masalas', 'masala', 'Pise masale for everyday cooking and blends for special dishes.', '/catalog-images/haldi.jpg'),
  ('Whole Spices', 'masala', 'Khade masale for tadka, grinding and slow cooking.', '/catalog-images/jeera.jpg'),
  ('Tea & Chai', 'grocery', 'Tea for everyday chai and spiced blends.', '/catalog-images/masala-chai.jpg'),
  ('Agarbatti & Puja', 'grocery', 'Incense sticks for puja and everyday use.', '/catalog-images/agarbatti.jpg'),
  ('Toffees & Chocolates', 'grocery', 'Toffees and chocolate for small treats and sharing.', '/catalog-images/milk-chocolate.jpg'),
  ('Namkeen & Snacks', 'grocery', 'Crunchy Indian snacks for tea time and on the go.', '/catalog-images/sev.jpg'),
  ('Everyday Grocery', 'grocery', 'Rice, dal and other pantry essentials.', '/catalog-images/chana-dal.jpg')
ON DUPLICATE KEY UPDATE id = categories.id;

-- Product rows list the category, name, SKU, stock unit, pack size, pack price,
-- stock used by one pack, homepage flag, image filename and description.
-- For weight stock, stock per pack is in kg. For pieces or packets, it is a count.
INSERT INTO products (id, category_id, name, sku, stock, featured, details)
SELECT UUID(), c.id, seed.name, seed.sku, 0, seed.featured,
  JSON_OBJECT(
    'unitType', seed.unit_type,
    'defaultPackSize', seed.pack_size,
    'packSizes', JSON_ARRAY(JSON_OBJECT(
      'size', seed.pack_size,
      'price', seed.price,
      'stockPerPack', seed.stock_per_pack
    )),
    'image', CONCAT('/catalog-images/', seed.image_file),
    'altText', seed.name,
    'subtitle', seed.description,
    'description', seed.description,
    'origin', '',
    'agmarkBatch', '',
    'badges', JSON_ARRAY()
  )
FROM (
  SELECT 'Ground Masalas' AS category, 'Haldi Powder' AS name, 'RDM-MAS-HALDI' AS sku,
    'weight' AS unit_type, '100 g' AS pack_size, 45 AS price, 0.100 AS stock_per_pack,
    1 AS featured, 'haldi.jpg' AS image_file, 'Turmeric powder for dals, sabzis and marinades.' AS description
  UNION ALL SELECT 'Ground Masalas', 'Lal Mirch Powder', 'RDM-MAS-LALMIRCH',
    'weight', '100 g', 65, 0.100, 0, 'lal-mirch.jpg', 'Red chilli powder for heat in everyday cooking.'
  UNION ALL SELECT 'Ground Masalas', 'Garam Masala', 'RDM-MAS-GARAM',
    'weight', '50 g', 65, 0.050, 0, 'garam-masala.jpg', 'An aromatic spice blend for curries and gravies.'
  UNION ALL SELECT 'Whole Spices', 'Sabut Jeera', 'RDM-WHL-JEERA',
    'weight', '100 g', 75, 0.100, 1, 'jeera.jpg', 'Whole cumin seeds for tadka and jeera rice.'
  UNION ALL SELECT 'Whole Spices', 'Sabut Kali Mirch', 'RDM-WHL-KALIMIRCH',
    'weight', '50 g', 70, 0.050, 0, 'kali-mirch.jpg', 'Whole black peppercorns to crush or grind as needed.'
  UNION ALL SELECT 'Whole Spices', 'Sabut Dhania', 'RDM-WHL-DHANIA',
    'weight', '100 g', 40, 0.100, 0, 'sabut-dhania.jpg', 'Whole coriander seeds for spice blends and tempering.'
  UNION ALL SELECT 'Tea & Chai', 'Assam CTC Tea', 'RDM-TEA-CTC',
    'weight', '250 g', 110, 0.250, 1, 'assam-tea.jpg', 'Granulated black tea for everyday milk chai.'
  UNION ALL SELECT 'Tea & Chai', 'Masala Chai Blend', 'RDM-TEA-MASALA',
    'weight', '100 g', 85, 0.100, 0, 'masala-chai.jpg', 'A spiced tea blend to brew at home.'
  UNION ALL SELECT 'Agarbatti & Puja', 'Chandan Agarbatti', 'RDM-PUJA-CHANDAN',
    'packets', '1 packet', 35, 1, 0, 'agarbatti.jpg', 'Sandalwood-scented incense sticks for puja.'
  UNION ALL SELECT 'Toffees & Chocolates', 'Caramel Toffee', 'RDM-SWT-TOFFEE',
    'packets', '1 packet', 35, 1, 0, 'toffee.jpg', 'Caramel-flavoured toffees for sharing.'
  UNION ALL SELECT 'Toffees & Chocolates', 'Milk Chocolate Bar', 'RDM-SWT-MILKCHOC',
    'pieces', '1 bar', 45, 1, 0, 'milk-chocolate.jpg', 'A milk chocolate bar.'
  UNION ALL SELECT 'Namkeen & Snacks', 'Besan Sev', 'RDM-SNK-SEV',
    'packets', '200 g packet', 60, 1, 1, 'sev.jpg', 'Crisp gram-flour sev to eat as a snack or add to chaat.'
  UNION ALL SELECT 'Namkeen & Snacks', 'Roasted Peanuts', 'RDM-SNK-PEANUTS',
    'packets', '150 g packet', 55, 1, 0, 'roasted-peanuts.jpg', 'Crunchy roasted peanuts. Contains peanuts.'
  UNION ALL SELECT 'Everyday Grocery', 'Basmati Rice', 'RDM-GRC-BASMATI',
    'weight', '1 kg', 140, 1, 0, 'basmati-rice.jpg', 'Long-grain basmati rice for pulao and biryani.'
  UNION ALL SELECT 'Everyday Grocery', 'Chana Dal', 'RDM-GRC-CHANADAL',
    'weight', '500 g', 65, 0.500, 0, 'chana-dal.jpg', 'Split Bengal gram for dals and savoury dishes.'
) seed
JOIN categories c ON c.name = seed.category
ON DUPLICATE KEY UPDATE id = products.id;

COMMIT;
