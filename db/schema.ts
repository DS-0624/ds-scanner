// src/db/schema.ts
import { pgTable, serial, text, timestamp, jsonb, pgEnum, integer } from 'drizzle-orm/pg-core';

// ENUMS
export const verificationEnum = pgEnum('verification_status', ['verified', 'flagged', 'pending']);

// 1. TENANTS (The Venue Owners)
export const tenants = pgTable('tenants', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// 2. VENUES (Restaurants / Temples)
export const venues = pgTable('venues', {
  id: serial('id').primaryKey(),
  tenantId: integer('tenant_id').references(() => tenants.id), // Changed to integer
  name: text('name').notNull(),
  slug: text('slug').unique().notNull(),
  type: text('type').notNull(),
  config: jsonb('config').default({ ask_gotra: false, ask_purpose: false }),
  createdAt: timestamp('created_at').defaultNow(),
});

// 3. SCANS (The Visitor Logs)
export const scans = pgTable('scans', {
  id: serial('id').primaryKey(),
  venueId: integer('venue_id').references(() => venues.id), // ✅ FIXED: Changed from serial to integer
  visitorName: text('visitor_name').notNull(),
  visitorContact: text('visitor_contact').notNull(),
  metaData: jsonb('metadata'),
  status: verificationEnum('status').default('verified'),
  scannedAt: timestamp('scanned_at').defaultNow(),
});