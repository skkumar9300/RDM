CREATE DATABASE IF NOT EXISTS rajdhara_masale CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rajdhara_masale;

CREATE TABLE IF NOT EXISTS admins (
  id INT UNSIGNED PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(160) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash CHAR(64) PRIMARY KEY,
  admin_id INT UNSIGNED NOT NULL,
  expires_at DATETIME NOT NULL,
  INDEX (expires_at),
  FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
) ENGINE=InnoDB;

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

CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL UNIQUE,
  product_type ENUM('masala', 'grocery') NOT NULL,
  description VARCHAR(500) NOT NULL,
  image VARCHAR(2048) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS products (
  id CHAR(36) PRIMARY KEY,
  category_id INT UNSIGNED NOT NULL,
  name VARCHAR(160) NOT NULL,
  sku VARCHAR(80) NOT NULL UNIQUE,
  stock DECIMAL(12,3) UNSIGNED NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  details JSON NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS shopkeepers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  shop_name VARCHAR(160) NOT NULL,
  owner_name VARCHAR(120) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(254) NOT NULL,
  address VARCHAR(500) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  pincode VARCHAR(6) NOT NULL,
  gstin VARCHAR(15) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS orders (
  id CHAR(36) PRIMARY KEY,
  checkout_hash CHAR(64) NOT NULL,
  customer_id CHAR(36) NULL,
  customer_name VARCHAR(120) NOT NULL,
  shop_name VARCHAR(160) NOT NULL DEFAULT '',
  phone VARCHAR(20) NOT NULL,
  alternate_phone VARCHAR(20) NOT NULL,
  address VARCHAR(500) NOT NULL,
  landmark VARCHAR(160) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  pincode VARCHAR(6) NOT NULL,
  total_amount DECIMAL(14,2) UNSIGNED NOT NULL,
  status ENUM('Pending WhatsApp Confirmation', 'Packed & Dispatched', 'In Transit', 'Delivered') NOT NULL DEFAULT 'Pending WhatsApp Confirmation',
  tracking_number VARCHAR(100) NOT NULL DEFAULT '',
  shopkeeper_id INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (created_at),
  CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL,
  FOREIGN KEY (shopkeeper_id) REFERENCES shopkeepers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id CHAR(36) NOT NULL,
  -- Snapshot of the original product ID, retained if that product is deleted.
  product_id CHAR(36) NULL,
  product_name VARCHAR(160) NOT NULL,
  pack_size VARCHAR(60) NOT NULL,
  quantity SMALLINT UNSIGNED NOT NULL,
  unit_price DECIMAL(10,2) UNSIGNED NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB;
