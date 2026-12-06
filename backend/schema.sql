CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cars (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  brand VARCHAR(100) NOT NULL,
  category VARCHAR(80) NOT NULL,
  name VARCHAR(120) NOT NULL UNIQUE,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(160) NOT NULL,
  price_per_day DECIMAL(10, 2) NOT NULL,
  details JSON NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT cars_price_check CHECK (price_per_day >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS bookings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  car_id INT UNSIGNED NOT NULL,
  pickup_date DATE NOT NULL,
  return_date DATE NOT NULL,
  actual_return_date DATE NULL,
  scheduled_days INT NOT NULL,
  actual_days INT NULL,
  price_per_day DECIMAL(10, 2) NOT NULL,
  total_cost DECIMAL(10, 2) NOT NULL,
  refund_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  late_charge_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  status ENUM('confirmed', 'active', 'completed', 'cancelled') NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT bookings_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT bookings_car_fk FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE RESTRICT,
  CONSTRAINT bookings_days_check CHECK (scheduled_days > 0),
  CONSTRAINT bookings_dates_check CHECK (return_date > pickup_date),
  CONSTRAINT bookings_actual_date_check CHECK (actual_return_date IS NULL OR actual_return_date >= pickup_date),
  CONSTRAINT bookings_price_check CHECK (price_per_day >= 0 AND total_cost >= 0 AND refund_amount >= 0 AND late_charge_amount >= 0),
  INDEX bookings_user_id_idx (user_id),
  INDEX bookings_car_id_idx (car_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT contact_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX contact_messages_created_at_idx (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
