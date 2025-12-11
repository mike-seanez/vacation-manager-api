-- ==========================================================
--  DATABASE: vacation-manager
--  DESCRIPTION: Blog + Vacation & Work Permit Management
--  LANGUAGE: English
--  AUTHOR: Miguel Rodriguez
-- ==========================================================
CREATE DATABASE IF NOT EXISTS vacation-manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'admin'@'%' IDENTIFIED BY 'vacation-manager';
GRANT ALL PRIVILEGES ON vacation-manager.* TO 'admin'@'%';
FLUSH PRIVILEGES;



-- ==========================================================
-- 1️⃣  ROLES
-- ==========================================================
CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE, -- 'administrator', 'human_resources', 'employee'
  description VARCHAR(255)
);

-- ==========================================================
-- 2️⃣  USERS
-- ==========================================================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  birth_date DATE,
  position VARCHAR(100),
  email VARCHAR(150) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL, -- bcrypt hash
  join_date DATE NOT NULL,
  role_id INT NOT NULL,
  avatar VARCHAR(255),
  preferred_language ENUM('es', 'en') DEFAULT 'es',
  employee_id VARCHAR(100) UNIQUE,
  department_id INT,
  phone VARCHAR(20),
  address VARCHAR(255),
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id),
  FOREIGN KEY (department_id) REFERENCES departments(id)
);

-- ==========================================================
-- 3️⃣  HOLIDAYS
-- ==========================================================
CREATE TABLE holidays (
  id INT AUTO_INCREMENT PRIMARY KEY,
  date DATE NOT NULL,
  description VARCHAR(150),
  year INT NOT NULL,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id)
);

-- ==========================================================
-- 4️⃣  VACATION DAYS BALANCE
-- ==========================================================
CREATE TABLE vacation_balances (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  year INT NOT NULL,
  available_days INT NOT NULL,
  used_days INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ==========================================================
-- 5️⃣  VACATION REQUESTS
-- ==========================================================
CREATE TABLE vacation_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_days INT NOT NULL,
  status ENUM('pending', 'approved', 'denied') DEFAULT 'pending',
  reason TEXT,
  response TEXT,
  reviewed_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (reviewed_by) REFERENCES users(id)
);

-- ==========================================================
-- 6️⃣  WORK PERMITS (special permissions for lateness, early leave, etc.)
-- ==========================================================
CREATE TABLE work_permits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  permit_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  reason TEXT,
  status ENUM('pending', 'approved', 'denied') DEFAULT 'pending',
  reviewed_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (reviewed_by) REFERENCES users(id)
);

-- ==========================================================
-- 7️⃣  BLOG ENTRIES
-- ==========================================================
CREATE TABLE blog_entries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author_id INT NOT NULL,
  cover_image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id)
);

-- ==========================================================
-- 8️⃣  BLOG CONTENT BLOCKS (supports mixed content: text, images, etc.)
-- ==========================================================
CREATE TABLE blog_blocks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  blog_entry_id INT NOT NULL,
  block_type ENUM('text', 'image') NOT NULL,
  content TEXT,                   -- For text blocks
  image_url VARCHAR(255),         -- For image blocks
  position INT NOT NULL,          -- Order of appearance
  FOREIGN KEY (blog_entry_id) REFERENCES blog_entries(id)
);

-- ==========================================================
-- 9️⃣  SESSIONS (optional JWT tracking)
-- ==========================================================
CREATE TABLE sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  jwt_token VARCHAR(512) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ==========================================================
-- 🔟  AUDIT LOG (optional)
-- ==========================================================
CREATE TABLE audit_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action VARCHAR(255),
  description TEXT,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



-- ==========================================================
-- 🌱 SEED INITIAL ROLES
-- ==========================================================
INSERT INTO roles (name, description)
VALUES 
  ('administrator', 'Full access to manage users, holidays, blog, and approvals'),
  ('human_resources', 'Can manage employees, holidays, and approve requests'),
  ('employee', 'Can request vacations, work permits, and read blog entries');

