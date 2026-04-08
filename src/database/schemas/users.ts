import { pgTable, uuid, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: uuid('id').primaryKey(),

    name: text('name').notNull(),

    email: text('email').notNull().unique(),

    password_hash: text('password_hash').notNull(),

    currency: varchar('currency', { length: 3 }).notNull().default('BRL'),

    created_at: timestamp('created_at', { withTimezone: true }).notNull(),
});
