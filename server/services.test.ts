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
  getTestimonials: vi.fn().mockResolvedValue([]),
  getTestimonialById: vi.fn().mockResolvedValue(null),
  createTestimonial: vi.fn().mockResolvedValue(null),
  updateTestimonial: vi.fn().mockResolvedValue(false),
  deleteTestimonial: vi.fn().mockResolvedValue(false),
  // Services mocks
  getServices: vi.fn().mockImplementation((activeOnly: boolean) => {
    if (activeOnly) {
      return Promise.resolve([
        {
          id: 1,
          title: "College Planning",
          description: "Comprehensive college planning service",
          entails: JSON.stringify(["Assessment", "Research", "Application support"]),
          intendedFor: "High school students seeking college guidance",
          iconName: "GraduationCap",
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
        title: "College Planning",
        description: "Comprehensive college planning service",
        entails: JSON.stringify(["Assessment", "Research", "Application support"]),
        intendedFor: "High school students seeking college guidance",
        iconName: "GraduationCap",
        isActive: true,
        displayOrder: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        title: "Executive Function Coaching",
        description: "Coaching for executive function skills",
        entails: JSON.stringify(["Time management", "Organization"]),
        intendedFor: "Students with ADHD who need support",
        iconName: "Brain",
        isActive: false,
        displayOrder: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  }),
  getServiceById: vi.fn().mockResolvedValue({
    id: 1,
    title: "College Planning",
    description: "Comprehensive college planning service",
    entails: JSON.stringify(["Assessment", "Research", "Application support"]),
    intendedFor: "High school students seeking college guidance",
    iconName: "GraduationCap",
    isActive: true,
    displayOrder: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  createService: vi.fn().mockResolvedValue({
    id: 3,
    title: "New Service",
    description: "New service description that is long enough",
    entails: JSON.stringify(["Item 1", "Item 2"]),
    intendedFor: "Target audience description here",
    iconName: "Briefcase",
    isActive: true,
    displayOrder: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  updateService: vi.fn().mockResolvedValue(true),
  deleteService: vi.fn().mockResolvedValue(true),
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

describe("services.list (public)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns active services for public users", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.services.list();

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0]).toHaveProperty("title");
    expect(result[0]).toHaveProperty("description");
    expect(result[0]).toHaveProperty("entails");
  });
});

describe("services.listAll (admin)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to list all services including inactive", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.services.listAll();

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
  });

  it("denies non-admin users from listing all services", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.services.listAll()).rejects.toThrow();
  });
});

describe("services.create", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to create a service", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.services.create({
      title: "New Service",
      description: "New service description that is long enough",
      entails: JSON.stringify(["Item 1", "Item 2"]),
      intendedFor: "Target audience description here",
      iconName: "Briefcase",
      isActive: true,
      displayOrder: 3,
    });

    expect(result).toHaveProperty("id");
    expect(result.title).toBe("New Service");
  });

  it("denies non-admin users from creating services", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.services.create({
        title: "Test",
        description: "Test description that is long enough",
        entails: "[]",
        intendedFor: "Test audience description here",
        iconName: "Briefcase",
        isActive: true,
        displayOrder: 1,
      })
    ).rejects.toThrow();
  });

  it("validates required fields", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.services.create({
        title: "",
        description: "Test description that is long enough",
        entails: "[]",
        intendedFor: "Test audience description here",
        iconName: "Briefcase",
        isActive: true,
        displayOrder: 1,
      })
    ).rejects.toThrow();
  });
});

describe("services.update", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to update a service", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.services.update({
      id: 1,
      data: {
        title: "Updated Service",
        isActive: false,
      },
    });

    expect(result).toEqual({ success: true });
  });

  it("denies non-admin users from updating services", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.services.update({
        id: 1,
        data: { title: "Updated" },
      })
    ).rejects.toThrow();
  });
});

describe("services.delete", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows admin to delete a service", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.services.delete({ id: 1 });

    expect(result).toEqual({ success: true });
  });

  it("denies non-admin users from deleting services", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.services.delete({ id: 1 })).rejects.toThrow();
  });
});
