-- Run this once against your PostgreSQL database to create the products table.

CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  slug        TEXT        NOT NULL UNIQUE,
  title       TEXT        NOT NULL,
  family      TEXT        NOT NULL,
  image       TEXT        NOT NULL,
  description TEXT        NOT NULL,
  notes_top   TEXT[]      DEFAULT NULL,
  notes_heart TEXT[]      DEFAULT NULL,
  notes_base  TEXT[]      DEFAULT NULL,
  year        SMALLINT    DEFAULT NULL,
  price       TEXT        DEFAULT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
