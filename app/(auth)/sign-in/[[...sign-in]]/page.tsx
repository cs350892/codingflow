import { SignIn } from '@clerk/nextjs'

// Top-level sign-in page. Clerk handles all of the forms and
// redirects; we just give it a little spacing so it looks nice.
export default function SignInPage() {
  return (
    <main className="flex justify-center items-center min-h-screen">
      <SignIn
        path="/sign-in"              // tracks the route used by next/router
        routing="path"               // required for app directory
        signUpUrl="/sign-up"         // link shown on the form
        afterSignInUrl="/"           // where to send user after success
      />
    </main>
  )
} 