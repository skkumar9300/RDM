-- Select the existing Rajdhara database before importing this migration.
-- The customers and customer_sessions tables are new. Existing orders stay in place.

CREATE TABLE IF NOT EXISTS customers (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone CHAR(10) NOT NULL UNIQUE,
  password_hash VARCHAR(160) NOT NULL,
  shop_name VARCHAR(160) NOT NULL DEFAULT '',
  delivery_phone VARCHAR(20) NOT NULL DEFAULT '',
  alternate_phone VARCHAR(20) NOT NULL DEFAULT '',
  address VARCHAR(500) NOT NULL DEFAULT '',
  landmark VARCHAR(160) NOT NULL DEFAULT '',
  city VARCHAR(100) NOT NULL DEFAULT '',
  state VARCHAR(100) NOT NULL DEFAULT '',
  pincode VARCHAR(6) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS customer_sessions (
  token_hash CHAR(64) PRIMARY KEY,
  customer_id CHAR(36) NOT NULL,
  expires_at DATETIME NOT NULL,
  INDEX (customer_id, expires_at),
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
) ENGINE=InnoDB;

SET @checkout_migration = IF(
  EXISTS(SELECT 1 FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'customer_id'),
  'DO 0',
  'ALTER TABLE orders ADD COLUMN customer_id CHAR(36) NULL AFTER checkout_hash'
);
PREPARE checkout_change FROM @checkout_migration;
EXECUTE checkout_change;
DEALLOCATE PREPARE checkout_change;

SET @checkout_migration = IF(
  EXISTS(SELECT 1 FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'shop_name'),
  'DO 0',
  'ALTER TABLE orders ADD COLUMN shop_name VARCHAR(160) NOT NULL DEFAULT '''' AFTER customer_name'
);
PREPARE checkout_change FROM @checkout_migration;
EXECUTE checkout_change;
DEALLOCATE PREPARE checkout_change;

SET @checkout_migration = IF(
  EXISTS(SELECT 1 FROM information_schema.REFERENTIAL_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND CONSTRAINT_NAME = 'fk_orders_customer'),
  'DO 0',
  'ALTER TABLE orders ADD CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL'
);
PREPARE checkout_change FROM @checkout_migration;
EXECUTE checkout_change;
DEALLOCATE PREPARE checkout_change;

-- Keep the original UUID as an order item snapshot even if a catalog product is deleted.
SET @checkout_migration = IF(
  EXISTS(SELECT 1 FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'order_items' AND COLUMN_NAME = 'product_id'),
  'DO 0',
  'ALTER TABLE order_items ADD COLUMN product_id CHAR(36) NULL AFTER order_id'
);
PREPARE checkout_change FROM @checkout_migration;
EXECUTE checkout_change;
DEALLOCATE PREPARE checkout_change;

SET @checkout_migration = NULL;
