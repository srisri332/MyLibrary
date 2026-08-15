"use client";

import { useState, type FormEvent } from "react";
import { PageHeading } from "@/components/app/page-heading";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Notice } from "@/components/ui/notice";
import { StatusBlock } from "@/components/ui/status-block";
import { useAuth } from "@/features/auth/use-auth";
import { useBooks } from "@/features/books/queries";
import { exportLocalBooks } from "@/lib/local/books";
import { getStorageMode } from "@/lib/books-repository";
import { supabaseUrl } from "@/lib/env";

export function SettingsPage() {
  const auth = useAuth();
  const books = useBooks();
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const storageMode = getStorageMode();

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    try {
      await auth.login(loginIdentifier, password);
      setPassword("");
      setMessage("Signed in.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not sign in.");
    }
  }

  async function copyExport() {
    await navigator.clipboard.writeText(exportLocalBooks());
    setMessage("Local library JSON copied.");
  }

  return (
    <>
      <PageHeading
        description='Configure Supabase, check storage mode, and manage the lightweight local fallback.'
        eyebrow='Preferences'
        title='SETTINGS_'
      />

      <section className='grid gap-3 md:grid-cols-3'>
        <StatusBlock
          label='Storage'
          value={storageMode === "supabase" ? "Supabase" : "Local"}
        />
        <StatusBlock label='Books cached' value={books.data?.length ?? 0} />
        <StatusBlock
          label='Auth'
          value={auth.isAuthenticated ? "Signed in" : "Not signed in"}
        />
      </section>

      <section className='mt-6 grid gap-5 lg:grid-cols-2'>
        <div className='border border-line bg-white p-5'>
          <h2 className='pixel-regular text-sm text-accent'>Supabase</h2>
          <dl className='mt-4 space-y-3 text-sm'>
            <div>
              <dt className='pixel-regular text-[10px] text-ink'>URL</dt>
              <dd className='mt-1 break-all text-muted'>
                {supabaseUrl || "Not configured"}
              </dd>
            </div>
            <div>
              <dt className='pixel-regular text-[10px] text-ink'>Table</dt>
              <dd className='mt-1 text-muted'>books</dd>
            </div>
          </dl>
          <Notice className='mt-5' title='Schema'>
            Run `supabase start`, then apply migrations in
            `supabase/migrations/`. Set `NEXT_PUBLIC_SUPABASE_URL` and
            `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local` and add a
            server-only `SUPABASE_SERVICE_ROLE_KEY` for backend operations.
          </Notice>
        </div>

        <div className='border border-line bg-white p-5'>
          <h2 className='pixel-regular text-sm text-accent'>Authentication</h2>
          {!auth.configured ? (
            <p className='mt-4 text-sm leading-6 text-muted'>
              Configure Supabase before signing in. The app can still run
              locally while you set it up.
            </p>
          ) : auth.isAuthenticated ? (
            <div className='mt-4'>
              <p className='text-sm text-muted'>
                Signed in as {auth.userEmail ?? "Supabase user"}.
              </p>
              <Button
                className='mt-4'
                onClick={() => void auth.logout()}
                variant='secondary'>
                Sign out
              </Button>
            </div>
          ) : (
            <form className='mt-4 grid gap-4' onSubmit={handleLogin}>
              <Field label='Email or username'>
                <Input
                  autoComplete='username'
                  onChange={(event) => setLoginIdentifier(event.target.value)}
                  placeholder='name@example.com'
                  type='text'
                  value={loginIdentifier}
                />
              </Field>
              <Field label='Password'>
                <Input
                  autoComplete='current-password'
                  onChange={(event) => setPassword(event.target.value)}
                  type='password'
                  value={password}
                />
              </Field>
              <Button type='submit' variant='primary'>
                Sign in
              </Button>
            </form>
          )}
        </div>

        <div className='border border-line bg-white p-5 lg:col-span-2'>
          <h2 className='pixel-regular text-sm text-accent'>Local fallback</h2>
          <p className='mt-3 max-w-2xl text-sm leading-6 text-muted'>
            Local fallback is meant for development and personal testing. It
            stores data in this browser only.
          </p>
          <Button
            className='mt-5'
            disabled={storageMode !== "local"}
            onClick={() => void copyExport()}>
            Copy local JSON
          </Button>
        </div>
      </section>

      {message ? (
        <Notice className='mt-5' title='Done'>
          {message}
        </Notice>
      ) : null}
      {error ? (
        <Notice className='mt-5' title='Error' tone='error'>
          {error}
        </Notice>
      ) : null}
    </>
  );
}
