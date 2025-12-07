import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions
vi.mock("./db", () => ({
  createBlogPost: vi.fn(),
  getBlogPosts: vi.fn(),
  getBlogPostById: vi.fn(),
  getBlogPostBySlug: vi.fn(),
  updateBlogPost: vi.fn(),
  deleteBlogPost: vi.fn(),
  // Include other mocks to prevent import errors
  createContactSubmission: vi.fn(),
  getContactSubmissions: vi.fn(),
  getContactSubmissionById: vi.fn(),
  updateContactSubmissionStatus: vi.fn(),
  deleteContactSubmission: vi.fn(),
  createTestimonial: vi.fn(),
  getTestimonials: vi.fn(),
  getTestimonialById: vi.fn(),
  updateTestimonial: vi.fn(),
  deleteTestimonial: vi.fn(),
  createService: vi.fn(),
  getServices: vi.fn(),
  getServiceById: vi.fn(),
  updateService: vi.fn(),
  deleteService: vi.fn(),
}));

// Mock email service
vi.mock("./email", () => ({
  sendContactNotification: vi.fn().mockResolvedValue(true),
}));

import {
  createBlogPost,
  getBlogPosts,
  getBlogPostById,
  getBlogPostBySlug,
  updateBlogPost,
  deleteBlogPost,
} from "./db";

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

describe("blog.list", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns published blog posts for public users", async () => {
    const mockPosts = [
      {
        id: 1,
        slug: "test-post",
        title: "Test Post",
        excerpt: "Test excerpt",
        content: "Test content",
        imageUrl: null,
        category: "Test",
        author: "Test Author",
        isPublished: true,
        publishedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    vi.mocked(getBlogPosts).mockResolvedValue(mockPosts);

    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.blog.list();

    expect(result).toEqual(mockPosts);
    expect(getBlogPosts).toHaveBeenCalledWith(true, 100);
  });
});

describe("blog.getBySlug", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns a published blog post by slug", async () => {
    const mockPost = {
      id: 1,
      slug: "test-post",
      title: "Test Post",
      excerpt: "Test excerpt",
      content: "Test content",
      imageUrl: null,
      category: "Test",
      author: "Test Author",
      isPublished: true,
      publishedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    vi.mocked(getBlogPostBySlug).mockResolvedValue(mockPost);

    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.blog.getBySlug({ slug: "test-post" });

    expect(result).toEqual(mockPost);
    expect(getBlogPostBySlug).toHaveBeenCalledWith("test-post");
  });

  it("throws NOT_FOUND for unpublished posts", async () => {
    const mockPost = {
      id: 1,
      slug: "draft-post",
      title: "Draft Post",
      excerpt: "Draft excerpt",
      content: "Draft content",
      imageUrl: null,
      category: "Test",
      author: "Test Author",
      isPublished: false,
      publishedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    vi.mocked(getBlogPostBySlug).mockResolvedValue(mockPost);

    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.blog.getBySlug({ slug: "draft-post" })).rejects.toThrow(
      "Blog post not found"
    );
  });
});

describe("blog.create (admin)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("creates a blog post when user is admin", async () => {
    const mockPost = {
      id: 1,
      slug: "new-post",
      title: "New Post",
      excerpt: "New excerpt for the post",
      content: "New content that is long enough to pass validation requirements",
      imageUrl: null,
      category: "Test",
      author: "Cheri Gaylord",
      isPublished: false,
      publishedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    vi.mocked(createBlogPost).mockResolvedValue(mockPost);

    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.blog.create({
      slug: "new-post",
      title: "New Post",
      excerpt: "New excerpt for the post",
      content: "New content that is long enough to pass validation requirements",
      category: "Test",
    });

    expect(result).toEqual(mockPost);
    expect(createBlogPost).toHaveBeenCalled();
  });

  it("throws FORBIDDEN when user is not admin", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.blog.create({
        slug: "new-post",
        title: "New Post",
        excerpt: "New excerpt for the post",
        content: "New content that is long enough to pass validation requirements",
      })
    ).rejects.toThrow("Admin access required");
  });
});

describe("blog.update (admin)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("updates a blog post when user is admin", async () => {
    vi.mocked(getBlogPostById).mockResolvedValue({
      id: 1,
      slug: "existing-post",
      title: "Existing Post",
      excerpt: "Existing excerpt",
      content: "Existing content",
      imageUrl: null,
      category: "Test",
      author: "Test Author",
      isPublished: false,
      publishedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    vi.mocked(updateBlogPost).mockResolvedValue(true);

    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.blog.update({
      id: 1,
      data: { title: "Updated Title" },
    });

    expect(result).toEqual({ success: true });
    expect(updateBlogPost).toHaveBeenCalled();
  });
});

describe("blog.delete (admin)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deletes a blog post when user is admin", async () => {
    vi.mocked(deleteBlogPost).mockResolvedValue(true);

    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.blog.delete({ id: 1 });

    expect(result).toEqual({ success: true });
    expect(deleteBlogPost).toHaveBeenCalledWith(1);
  });

  it("throws FORBIDDEN when user is not admin", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.blog.delete({ id: 1 })).rejects.toThrow(
      "Admin access required"
    );
  });
});
