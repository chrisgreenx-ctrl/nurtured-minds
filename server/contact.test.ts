import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions with correct names
vi.mock("./db", () => ({
  createContactSubmission: vi.fn().mockResolvedValue({
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "555-1234",
    gradeLevel: "11th Grade",
    message: "Test message",
    status: "new",
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  getContactSubmissions: vi.fn().mockResolvedValue([
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "555-1234",
      gradeLevel: "11th Grade",
      message: "Test message",
      status: "new",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]),
  getContactSubmissionById: vi.fn().mockResolvedValue({
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "555-1234",
    gradeLevel: "11th Grade",
    message: "Test message",
    status: "new",
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  updateContactSubmissionStatus: vi.fn().mockResolvedValue(true),
  deleteContactSubmission: vi.fn().mockResolvedValue(true),
  // Testimonials mocks
  getTestimonials: vi.fn().mockResolvedValue([]),
  getTestimonialById: vi.fn().mockResolvedValue(null),
  createTestimonial: vi.fn().mockResolvedValue(null),
  updateTestimonial: vi.fn().mockResolvedValue(false),
  deleteTestimonial: vi.fn().mockResolvedValue(false),
  // Services mocks
  getServices: vi.fn().mockResolvedValue([]),
  getServiceById: vi.fn().mockResolvedValue(null),
  createService: vi.fn().mockResolvedValue(null),
  updateService: vi.fn().mockResolvedValue(false),
  deleteService: vi.fn().mockResolvedValue(false),
}));

// Mock the notification function
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("successfully submits a contact form with valid data", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      phone: "555-1234",
      gradeLevel: "11th Grade",
      message: "I am interested in your services.",
    });

    expect(result).toHaveProperty("success", true);
  });

  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        firstName: "",
        lastName: "Doe",
        email: "john@example.com",
        message: "Test message here",
      })
    ).rejects.toThrow();
  });

  it("validates email format", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        firstName: "John",
        lastName: "Doe",
        email: "invalid-email",
        message: "Test message here",
      })
    ).rejects.toThrow();
  });
});

describe("contact.list", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to list contact submissions", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it("denies non-admin users from listing contacts", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.contact.list()).rejects.toThrow();
  });

  it("denies unauthenticated users from listing contacts", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.contact.list()).rejects.toThrow();
  });
});

describe("contact.updateStatus", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to update contact status", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.updateStatus({
      id: 1,
      status: "read",
    });

    expect(result).toEqual({ success: true });
  });

  it("denies non-admin users from updating status", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.updateStatus({ id: 1, status: "read" })
    ).rejects.toThrow();
  });
});

describe("contact.delete", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to delete contact submission", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.delete({ id: 1 });

    expect(result).toEqual({ success: true });
  });

  it("denies non-admin users from deleting contacts", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.contact.delete({ id: 1 })).rejects.toThrow();
  });
});
