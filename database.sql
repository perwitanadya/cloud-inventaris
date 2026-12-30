CREATE DATABASE IF NOT EXISTS db_inventaris;

USE db_inventaris;

CREATE TABLE IF NOT EXISTS barang (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_barang VARCHAR(100) NOT NULL,
    kategori VARCHAR(100) NOT NULL,
    stok INT NOT NULL,
    harga DECIMAL(12,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO barang (nama_barang, kategori, stok, harga)
VALUES
('Laptop', 'Elektronik', 10, 7500000),
('Printer', 'Elektronik', 5, 1500000),
('Kursi Kantor', 'Furniture', 15, 350000);