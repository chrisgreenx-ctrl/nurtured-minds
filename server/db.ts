import { eq, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, 
  InsertContactSubmission, contactSubmissions, ContactSubmission,
  InsertTestimonial, testimonials, Testimonial,
  InsertService, services, Service,
  InsertBlogPost, blogPosts, BlogPost
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============ USER QUERIES ============

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ CONTACT SUBMISSIONS QUERIES ============

export async function createContactSubmission(data: InsertContactSubmission): Promise<ContactSubmission | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create contact submission: database not available");
    return null;
  }

  try {
    await db.insert(contactSubmissions).values(data);
    const result = await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.id)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to create contact submission:", error);
    throw error;
  }
}

export async function getContactSubmissions(limit = 100): Promise<ContactSubmission[]> {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt)).limit(limit);
}

export async function getContactSubmissionById(id: number): Promise<ContactSubmission | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(contactSubmissions).where(eq(contactSubmissions.id, id)).limit(1);
  return result[0] || null;
}

export async function updateContactSubmissionStatus(id: number, status: ContactSubmission['status']): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.update(contactSubmissions).set({ status }).where(eq(contactSubmissions.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to update contact submission status:", error);
    return false;
  }
}

export async function deleteContactSubmission(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(contactSubmissions).where(eq(contactSubmissions.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete contact submission:", error);
    return false;
  }
}

// ============ TESTIMONIALS QUERIES ============

export async function createTestimonial(data: InsertTestimonial): Promise<Testimonial | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    await db.insert(testimonials).values(data);
    const result = await db.select().from(testimonials).orderBy(desc(testimonials.id)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to create testimonial:", error);
    throw error;
  }
}

export async function getTestimonials(activeOnly = false): Promise<Testimonial[]> {
  const db = await getDb();
  if (!db) return [];

  if (activeOnly) {
    return db.select().from(testimonials).where(eq(testimonials.isActive, true)).orderBy(asc(testimonials.displayOrder));
  }
  return db.select().from(testimonials).orderBy(asc(testimonials.displayOrder));
}

export async function getTestimonialById(id: number): Promise<Testimonial | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(testimonials).where(eq(testimonials.id, id)).limit(1);
  return result[0] || null;
}

export async function updateTestimonial(id: number, data: Partial<InsertTestimonial>): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.update(testimonials).set(data).where(eq(testimonials.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to update testimonial:", error);
    return false;
  }
}

export async function deleteTestimonial(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(testimonials).where(eq(testimonials.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete testimonial:", error);
    return false;
  }
}

// ============ SERVICES QUERIES ============

export async function createService(data: InsertService): Promise<Service | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    await db.insert(services).values(data);
    const result = await db.select().from(services).orderBy(desc(services.id)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to create service:", error);
    throw error;
  }
}

export async function getServices(activeOnly = false): Promise<Service[]> {
  const db = await getDb();
  if (!db) return [];

  if (activeOnly) {
    return db.select().from(services).where(eq(services.isActive, true)).orderBy(asc(services.displayOrder));
  }
  return db.select().from(services).orderBy(asc(services.displayOrder));
}

export async function getServiceById(id: number): Promise<Service | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(services).where(eq(services.id, id)).limit(1);
  return result[0] || null;
}

export async function updateService(id: number, data: Partial<InsertService>): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.update(services).set(data).where(eq(services.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to update service:", error);
    return false;
  }
}

export async function deleteService(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(services).where(eq(services.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete service:", error);
    return false;
  }
}

// ============ BLOG POSTS QUERIES ============

export async function createBlogPost(data: InsertBlogPost): Promise<BlogPost | null> {
  const db = await getDb();
  if (!db) return null;

  try {
    await db.insert(blogPosts).values(data);
    const result = await db.select().from(blogPosts).orderBy(desc(blogPosts.id)).limit(1);
    return result[0] || null;
  } catch (error) {
    console.error("[Database] Failed to create blog post:", error);
    throw error;
  }
}

export async function getBlogPosts(publishedOnly = false, limit = 100): Promise<BlogPost[]> {
  const db = await getDb();
  if (!db) return [];

  if (publishedOnly) {
    return db.select().from(blogPosts).where(eq(blogPosts.isPublished, true)).orderBy(desc(blogPosts.publishedAt)).limit(limit);
  }
  return db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt)).limit(limit);
}

export async function getBlogPostById(id: number): Promise<BlogPost | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  return result[0] || null;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  return result[0] || null;
}

export async function updateBlogPost(id: number, data: Partial<InsertBlogPost>): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.update(blogPosts).set(data).where(eq(blogPosts.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to update blog post:", error);
    return false;
  }
}

export async function deleteBlogPost(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    await db.delete(blogPosts).where(eq(blogPosts.id, id));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete blog post:", error);
    return false;
  }
}
