import { pgTable, uuid, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: uuid('id').primaryKey(),

    name: text('name').notNull(),

    email: text('email').notNull().unique(),

    hash_password: text('password_hash').notNull(),

    currency: varchar('currency', { length: 3 }).notNull().default('BRL'),

    createdAt: timestamp('created_at', { withTimezone: true })
        .defaultNow()
        .notNull(),
});
