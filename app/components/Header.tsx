'use client';

import Link from 'next/link';
import { useUser, SignOutButton } from '@clerk/nextjs';

export default function Header() {
  const { isSignedIn, user } = useUser();

  return (
    <header className="p-4 flex justify-between bg-gray-100">
      <Link href="/">Home</Link>

      <div>
        {isSignedIn ? (
          <>
            <span className="mr-4">
              Hello, {user?.firstName || user?.emailAddresses?.[0]?.emailAddress}
            </span>
            <SignOutButton>
              <button className="px-3 py-1 bg-red-500 text-white rounded">Sign out</button>
            </SignOutButton>
          </>
        ) : (
          <>
            <Link href="/sign-in" className="mr-4">
              Sign in
            </Link>
            <Link href="/sign-up">Sign up</Link>
          </>
        )}
      </div>
    </header>
  );
}