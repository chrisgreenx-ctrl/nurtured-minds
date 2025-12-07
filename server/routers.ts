import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { notifyOwner } from "./_core/notification";
import {
  createContactSubmission,
  getContactSubmissions,
  getContactSubmissionById,
  updateContactSubmissionStatus,
  deleteContactSubmission,
  createTestimonial,
  getTestimonials,
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
} from "./db";

// Zod schemas for validation
const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  gradeLevel: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const testimonialSchema = z.object({
  quote: z.string().min(10, "Quote must be at least 10 characters"),
  attribution: z.string().min(1, "Attribution is required"),
  photoUrl: z.string().optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().optional(),
});

const serviceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  entails: z.string(), // JSON array as string
  intendedFor: z.string().min(10, "Intended for must be at least 10 characters"),
  iconName: z.string().optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().optional(),
});

// Admin procedure middleware
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Contact form procedures
  contact: router({
    // Public: Submit contact form
    submit: publicProcedure
      .input(contactFormSchema)
      .mutation(async ({ input }) => {
        const submission = await createContactSubmission({
          firstName: input.firstName,
          lastName: input.lastName,
          email: input.email,
          phone: input.phone || null,
          gradeLevel: input.gradeLevel || null,
          message: input.message,
        });

        if (!submission) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to save contact submission' });
        }

        // Send notification to owner
        try {
          await notifyOwner({
            title: `New Contact Form Submission from ${input.firstName} ${input.lastName}`,
            content: `
**New Contact Form Submission**

**Name:** ${input.firstName} ${input.lastName}
**Email:** ${input.email}
**Phone:** ${input.phone || 'Not provided'}
**Grade Level:** ${input.gradeLevel || 'Not provided'}

**Message:**
${input.message}
            `.trim(),
          });
        } catch (error) {
          console.error("Failed to send notification:", error);
          // Don't fail the submission if notification fails
        }

        return { success: true, id: submission.id };
      }),

    // Admin: List all submissions
    list: adminProcedure.query(async () => {
      return getContactSubmissions();
    }),

    // Admin: Get single submission
    getById: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const submission = await getContactSubmissionById(input.id);
        if (!submission) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Submission not found' });
        }
        return submission;
      }),

    // Admin: Update status
    updateStatus: adminProcedure
      .input(z.object({
        id: z.number(),
        status: z.enum(['new', 'read', 'responded', 'archived']),
      }))
      .mutation(async ({ input }) => {
        const success = await updateContactSubmissionStatus(input.id, input.status);
        if (!success) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to update status' });
        }
        return { success: true };
      }),

    // Admin: Delete submission
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const success = await deleteContactSubmission(input.id);
        if (!success) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to delete submission' });
        }
        return { success: true };
      }),
  }),

  // Testimonials procedures
  testimonials: router({
    // Public: Get active testimonials
    list: publicProcedure.query(async () => {
      return getTestimonials(true); // Only active ones for public
    }),

    // Admin: Get all testimonials
    listAll: adminProcedure.query(async () => {
      return getTestimonials(false);
    }),

    // Admin: Get single testimonial
    getById: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const testimonial = await getTestimonialById(input.id);
        if (!testimonial) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Testimonial not found' });
        }
        return testimonial;
      }),

    // Admin: Create testimonial
    create: adminProcedure
      .input(testimonialSchema)
      .mutation(async ({ input }) => {
        const testimonial = await createTestimonial({
          quote: input.quote,
          attribution: input.attribution,
          photoUrl: input.photoUrl || null,
          isActive: input.isActive ?? true,
          displayOrder: input.displayOrder ?? 0,
        });
        if (!testimonial) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to create testimonial' });
        }
        return testimonial;
      }),

    // Admin: Update testimonial
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: testimonialSchema.partial(),
      }))
      .mutation(async ({ input }) => {
        const success = await updateTestimonial(input.id, input.data);
        if (!success) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to update testimonial' });
        }
        return { success: true };
      }),

    // Admin: Delete testimonial
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const success = await deleteTestimonial(input.id);
        if (!success) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to delete testimonial' });
        }
        return { success: true };
      }),
  }),

  // Services procedures
  services: router({
    // Public: Get active services
    list: publicProcedure.query(async () => {
      return getServices(true); // Only active ones for public
    }),

    // Admin: Get all services
    listAll: adminProcedure.query(async () => {
      return getServices(false);
    }),

    // Admin: Get single service
    getById: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const service = await getServiceById(input.id);
        if (!service) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Service not found' });
        }
        return service;
      }),

    // Admin: Create service
    create: adminProcedure
      .input(serviceSchema)
      .mutation(async ({ input }) => {
        const service = await createService({
          title: input.title,
          description: input.description,
          entails: input.entails,
          intendedFor: input.intendedFor,
          iconName: input.iconName || 'Briefcase',
          isActive: input.isActive ?? true,
          displayOrder: input.displayOrder ?? 0,
        });
        if (!service) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to create service' });
        }
        return service;
      }),

    // Admin: Update service
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: serviceSchema.partial(),
      }))
      .mutation(async ({ input }) => {
        const success = await updateService(input.id, input.data);
        if (!success) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to update service' });
        }
        return { success: true };
      }),

    // Admin: Delete service
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const success = await deleteService(input.id);
        if (!success) {
          throw new TRPCError({ code: 'INTERNAL_SERVER_ERROR', message: 'Failed to delete service' });
        }
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
