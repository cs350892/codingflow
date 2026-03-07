import { clerkMiddleware } from '@clerk/nextjs/server';

// The middleware file must be named `middleware.ts` so that Next.js picks it up.
// Renaming or moving this file to another name (for example `proxy.ts`) will
// cause Next.js to ignore it, and Clerk's session checking/redirects won't run.
// The matcher below ensures that Clerk runs on all non-static and API routes.

export default clerkMiddleware();

export const config = {
  matcher: [
    // Run on all routes except Next.js internals and static file assets
    '/((?!_next|[^?]*\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Also protect API and tRPC routes
    '/(api|trpc)(.*)',
  ],
};
