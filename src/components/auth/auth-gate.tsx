"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Notice } from "@/components/ui/notice";
import { useAuth } from "@/features/auth/use-auth";

export function AuthGate({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await auth.login(loginIdentifier, password);
      setLoginIdentifier("");
      setPassword("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not sign in.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!auth.configured) {
    return (
      <main className='flex min-h-screen items-center justify-center bg-panel px-4 py-10'>
        <div className='w-full max-w-lg border border-line bg-white p-6'>
          <p className='pixel-regular text-xs text-accent'>AUTH_REQUIRED_</p>
          <h1 className='mt-3 text-2xl font-black uppercase tracking-tight text-ink'>
            Supabase is not configured
          </h1>
          <p className='mt-3 text-sm leading-6 text-muted'>
            Set NEXT_PUBLIC_SUPABASE_URL and
            NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in your environment to enable
            sign-in.
          </p>
        </div>
      </main>
    );
  }

  if (!auth.isAuthenticated) {
    return (
      <main className='flex min-h-screen items-center justify-center bg-panel px-4 py-10'>
        <div className='w-full max-w-md border border-line bg-white p-6'>
          <p className='pixel-regular text-xs text-accent'>MY BOOK LIBRARY_</p>
          <h1 className='mt-3 text-2xl font-black uppercase tracking-tight text-ink'>
            Sign in
          </h1>
          <p className='mt-2 text-sm text-muted'>
            Use your Supabase email and password to continue.
          </p>

          <form className='mt-6 grid gap-4' onSubmit={handleLogin}>
            <Field label='Email address'>
              <Input
                autoComplete='username'
                name='loginIdentifier'
                onChange={(event) => setLoginIdentifier(event.target.value)}
                placeholder='name@example.com'
                type='text'
                value={loginIdentifier}
              />
            </Field>

            <Field label='Password'>
              <Input
                autoComplete='current-password'
                name='password'
                onChange={(event) => setPassword(event.target.value)}
                type='password'
                value={password}
              />
            </Field>

            <Button disabled={isSubmitting} type='submit' variant='primary'>
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          {error ? (
            <Notice className='mt-4' title='Error' tone='error'>
              {error}
            </Notice>
          ) : null}
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
