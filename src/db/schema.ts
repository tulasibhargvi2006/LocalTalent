import {
  pgTable, uuid, text, integer, real, timestamp, boolean,
  vector, index, uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  name: text('name').notNull(),
  phone: text('phone'),
  emailVerified: boolean('email_verified').default(true).notNull(), // 👈 ADD THIS
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const profiles = pgTable('profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }).unique(),
  bio: text('bio').notNull().default(''),
  category: text('category').notNull().default('other'),
  skills: text('skills').array().notNull().default([]),       // free-text tags
  city: text('city'),
  age: integer('age'),
  gender: text('gender'),
  phone: text('phone'),
  experienceYears: integer('experience_years'),
  lat: real('lat'),
  lng: real('lng'),
  serviceRadiusKm: integer('service_radius_km').notNull().default(5),
  hourlyRate: integer('hourly_rate'),
  availability: text('availability').array().notNull().default([]), // ['Mon','Tue','Evening']
  avgRating: real('avg_rating').default(0).notNull(),
  ratingCount: integer('rating_count').default(0).notNull(),
  embedding: vector('embedding', { dimensions: 768 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  isVerified: boolean('is_verified').default(false).notNull()
}, (t) => [
  index('profiles_embedding_idx').using('hnsw', t.embedding.op('vector_cosine_ops')),
  index('profiles_geo_idx').on(t.lat, t.lng),
]);

export const requests = pgTable('requests', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  category: text('category').notNull().default('other'),
  budget: integer('budget'),
  lat: real('lat'),
  lng: real('lng'),
  status: text('status').notNull().default('open'), // open, matched, completed
  acceptedById: uuid('accepted_by_id').references(() => profiles.id),
  embedding: vector('embedding', { dimensions: 768 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const matches = pgTable('matches', {
  id: uuid('id').defaultRandom().primaryKey(),
  requestId: uuid('request_id').notNull().references(() => requests.id, { onDelete: 'cascade' }),
  profileId: uuid('profile_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  score: real('score').notNull(),
  status: text('status').notNull().default('pending'), // pending|accepted|declined
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (t) => [
  uniqueIndex('matches_unique').on(t.requestId, t.profileId),
]);

export const portfolioImages = pgTable('portfolio_images', {
  id: uuid('id').defaultRandom().primaryKey(),
  profileId: uuid('profile_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  caption: text('caption'),
  sortOrder: integer('sort_order').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const reviews = pgTable('reviews', {
  id: uuid('id').defaultRandom().primaryKey(),
  profileId: uuid('profile_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  reviewerName: text('reviewer_name').notNull(),
  rating: integer('rating').notNull(), // 1-5
  comment: text('comment'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
export const reports = pgTable('reports', {
  id: uuid('id').defaultRandom().primaryKey(),
  // 👇 ADD onDelete cascade here
  reporterId: uuid('reporter_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  // 👇 ADD onDelete cascade here
  reportedProfileId: uuid('reported_profile_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  reason: text('reason').notNull(),
  status: text('status').default('pending').notNull(), 
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
// ... existing tables ...

export const jobRequests = pgTable('job_requests', {
  id: uuid('id').defaultRandom().primaryKey(),
  requesterId: uuid('requester_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  providerId: uuid('provider_id').notNull().references(() => profiles.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  budget: integer('budget'),
  status: text('status').notNull().default('pending'), // pending, accepted, declined, completed
  createdAt: timestamp('created_at').defaultNow().notNull(),
});


// New table for email verification tokens
export const emailVerificationTokens = pgTable('email_verification_tokens', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  token: text('token').notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
});

// New table for password reset tokens
export const passwordResetTokens = pgTable('password_reset_tokens', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  token: text('token').notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
});