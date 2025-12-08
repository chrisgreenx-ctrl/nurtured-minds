# Nurtured Minds Full-Stack Migration TODO

## Database Schema
- [x] Create contact_submissions table
- [x] Create testimonials table
- [x] Create services table
- [x] Push database migrations

## Server-Side (tRPC Procedures)
- [x] Contact form submission procedure with Zod validation
- [x] Owner notification on new contact submission
- [x] Testimonials CRUD procedures
- [x] Services CRUD procedures
- [x] Admin-only procedures for content management

## Frontend Pages
- [x] Home page with all sections (Hero, Who We Help, Our Approach, Services Overview, Testimonials, Blog Teaser, Final CTA)
- [x] About page
- [x] Services page
- [x] Testimonials page
- [x] Contact page with form
- [x] Privacy Policy page

## Components
- [x] Navigation header (responsive)
- [x] Footer
- [x] Hero section
- [x] Who We Help section
- [x] Our Approach section
- [x] Services Overview section
- [x] Testimonial Snippet section
- [x] Blog Teaser section
- [x] Final CTA section
- [x] Contact form with validation
- [x] Service cards
- [x] Testimonial cards

## Admin Dashboard
- [x] Admin layout with sidebar
- [x] Contact submissions list view
- [x] Testimonials management (CRUD)
- [x] Services management (CRUD)

## Testing & Polish
- [x] Test contact form submission (unit tests)
- [x] Test email notifications (unit tests)
- [x] Test testimonials CRUD (unit tests)
- [x] Test services CRUD (unit tests)
- [x] Verify responsive design
- [x] Error handling and loading states


## Email Configuration Update
- [x] Update owner email to cheri@nurturedminds.net
- [x] Update admin access configuration
- [x] Update contact form notification recipient


## Direct Email Notifications to Cheri
- [x] Set up email service to send notifications directly to cheri@nurturedminds.net
- [x] Update contact form to send email notifications to cheri@nurturedminds.net
- [x] Test email delivery (API key validated)


## Email Delivery Fix
- [x] Debug why emails are not delivering to cheri@nurturedminds.net (was using resend.dev instead of verified domain)
- [x] Fix email delivery configuration (now using noreply@nurturedminds.net)


## Admin Access for Cheri
- [ ] Grant admin role to cheri@nurturedminds.net


## Blog Functionality
- [x] Create blog posts database table
- [x] Add blog tRPC procedures (list, get by slug, create, update, delete)
- [x] Create blog listing page
- [x] Create individual blog post page
- [x] Write blog content for landing page entries
- [x] Update BlogTeaserSection to link to real posts
- [x] Add blog management to admin dashboard


## Admin Access & Blog Images
- [x] Grant admin role to Cheri (cheri@nurturedminds.net)
- [x] Find and add image for "5 Key Executive Function Skills for College Success" blog post
- [x] Find and add image for "How to Find a Truly Supportive College for Students with LD" blog post
- [x] Find and add image for "The Power of Self-Advocacy: A Guide for Neurodiverse Teens" blog post


## New Blog Images
- [x] Find better image for "5 Key Executive Function Skills for College Success"
- [x] Find better image for "How to Find a Truly Supportive College for Students with LD"
- [x] Find better image for "The Power of Self-Advocacy: A Guide for Neurodiverse Teens"


## Legal Pages
- [x] Create Privacy Policy page (already existed)
- [x] Create Terms of Service page
- [x] Create Accessibility page
- [x] Update footer with links to legal pages


## Bug Fixes
- [x] Fix mobile navigation scroll issue (pages start at bottom instead of top)
- [x] Verify Privacy Policy page is properly linked from footer (already linked correctly)

- [x] Add admin console link to bottom of footer

- [x] Add LinkedIn link: https://www.linkedin.com/in/cherigaylord
- [x] Add Instagram link: https://www.instagram.com/cherigconsulting2022
- [x] Add Facebook link: https://www.facebook.com/cheri.gaylord
- [x] Fix admin login redirect to go directly to admin console

- [x] Fix OAuth callback error - using sessionStorage for returnTo redirect

- [x] Create contact form confirmation page for Google Ads conversion tracking
- [x] Redirect to confirmation page after successful form submission

- [x] Push current website files to GitHub repository

- [x] Add Google Ads tag (gtag.js) to HTML template

- [x] Fix nested anchor tag error on homepage (Header NavigationMenuLink)
