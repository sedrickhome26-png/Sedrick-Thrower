import { sqliteTable, text, real, integer } from 'drizzle-orm/sqlite-core';

export const agents = sqliteTable('agents', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  type: text('type').notNull(),
  status: text('status').notNull(),
  efficiency: real('efficiency').notNull(),
  lastSync: text('lastSync').notNull(),
});

export const vehicles = sqliteTable('vehicles', {
  id: text('id').primaryKey(),
  model: text('model').notNull(),
  range: integer('range').notNull(),
  horsepower: integer('horsepower').notNull(),
  status: text('status').notNull(),
});
