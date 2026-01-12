-- liquibase formatted sql

-- changeset yavuzselim:23
-- comment: Kategori ve Teknoloji tablolarina icon kolonu ekle

ALTER TABLE categories ADD COLUMN icon VARCHAR(255);
ALTER TABLE technologies ADD COLUMN icon VARCHAR(255);