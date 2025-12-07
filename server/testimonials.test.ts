import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions with correct names
vi.mock("./db", () => ({
  // Contact mocks
  createContactSubmission: vi.fn().mockResolvedValue(null),
  getContactSubmissions: vi.fn().mockResolvedValue([]),
  getContactSubmissionById: vi.fn().mockResolvedValue(null),
  updateContactSubmissionStatus: vi.fn().mockResolvedValue(false),
  deleteContactSubmission: vi.fn().mockResolvedValue(false),
  // Testimonials mocks
  getTestimonials: vi.fn().mockImplementation((activeOnly: boolean) => {
    if (activeOnly) {
      return Promise.resolve([
        {
          id: 1,
          quote: "Great service!",
          attribution: "Happy Parent",
          photoUrl: null,
          isActive: true,
          displayOrder: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
    }
    return Promise.resolve([
      {
        id: 1,
        quote: "Great service!",
        attribution: "Happy Parent",
        photoUrl: null,
        isActive: true,
        displayOrder: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        quote: "Inactive testimonial",
        attribution: "Another Parent",
        photoUrl: null,
        isActive: false,
        displayOrder: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  }),
  getTestimonialById: vi.fn().mockResolvedValue({
    id: 1,
    quote: "Great service!",
    attribution: "Happy Parent",
    photoUrl: null,
    isActive: true,
    displayOrder: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  createTestimonial: vi.fn().mockResolvedValue({
    id: 3,
    quote: "New testimonial",
    attribution: "New Client",
    photoUrl: null,
    isActive: true,
    displayOrder: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  updateTestimonial: vi.fn().mockResolvedValue(true),
  deleteTestimonial: vi.fn().mockResolvedValue(true),
  // Services mocks
  getServices: vi.fn().mockResolvedValue([]),
  getServiceById: vi.fn().mockResolvedValue(null),
  createService: vi.fn().mockResolvedValue(null),
  updateService: vi.fn().mockResolvedValue(false),
  deleteService: vi.fn().mockResolvedValue(false),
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

describe("testimonials.list (public)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns active testimonials for public users", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.testimonials.list();

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toHaveProperty("quote");
    expect(result[0]).toHaveProperty("attribution");
  });
});

describe("testimonials.listAll (admin)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to list all testimonials including inactive", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.testimonials.listAll();

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
  });

  it("denies non-admin users from listing all testimonials", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.testimonials.listAll()).rejects.toThrow();
  });
});

describe("testimonials.create", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to create a testimonial", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.testimonials.create({
      quote: "New testimonial quote that is long enough",
      attribution: "New Client",
      isActive: true,
      displayOrder: 3,
    });

    expect(result).toHaveProperty("id");
    expect(result.quote).toBe("New testimonial");
  });

  it("denies non-admin users from creating testimonials", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.testimonials.create({
        quote: "Test quote that is long enough",
        attribution: "Test",
        isActive: true,
        displayOrder: 1,
      })
    ).rejects.toThrow();
  });

  it("validates required fields", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.testimonials.create({
        quote: "",
        attribution: "Test",
        isActive: true,
        displayOrder: 1,
      })
    ).rejects.toThrow();
  });
});

describe("testimonials.update", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to update a testimonial", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.testimonials.update({
      id: 1,
      data: {
        quote: "Updated quote that is long enough",
        isActive: false,
      },
    });

    expect(result).toEqual({ success: true });
  });

  it("denies non-admin users from updating testimonials", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.testimonials.update({
        id: 1,
        data: { quote: "Updated quote that is long enough" },
      })
    ).rejects.toThrow();
  });
});

describe("testimonials.delete", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to delete a testimonial", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.testimonials.delete({ id: 1 });

    expect(result).toEqual({ success: true });
  });

  it("denies non-admin users from deleting testimonials", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.testimonials.delete({ id: 1 })).rejects.toThrow();
  });
});
