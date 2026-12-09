'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, Loader2, Lock, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import logoMain from '@/src/assets/SP VET CARE LTD-Main Logo.png';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user) {
        setErrorMsg(error?.message || 'Invalid admin email or password.');
        return;
      }

      // Verify user exists in admin_users authorization table
      const { data: adminRecord, error: adminErr } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', data.user.id)
        .maybeSingle();

      if (adminErr || !adminRecord) {
        await supabase.auth.signOut();
        setErrorMsg('This account is not authorized for SP Vet Care Admin Portal access.');
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setErrorMsg('Unable to sign in right now. Please verify your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-[#061C35] via-[#073B75] to-[#0D4F94] flex flex-col justify-center items-center px-5 py-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-96 h-96 rounded-full bg-[#39A7E8]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-28 w-96 h-96 rounded-full bg-[#1266B3]/25 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md flex flex-col gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start text-[14px] font-semibold text-white/85 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to SP Vet Care Website</span>
        </Link>

        <div className="bg-white rounded-3xl border border-[#E2EAF2] shadow-2xl overflow-hidden">
          <div className="bg-[#F4F8FC] border-b border-[#E2EAF2] px-7 py-6 flex items-center justify-between gap-4">
            <Image
              src={logoMain}
              alt="SP Vet Care Limited"
              priority
              className="h-10 w-auto object-contain shrink-0"
            />
            <div className="flex flex-col text-right">
              <span className="text-[11px] font-semibold tracking-wide uppercase text-[#1266B3]">
                Protected Portal
              </span>
              <h1 className="font-[var(--font-display)] text-[17px] font-bold text-[#172B45]">
                Admin Sign In
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-7 flex flex-col gap-5">
            <p className="text-[14px] leading-[1.55] text-[#475569]">
              Sign in with your authorized administrator credentials to manage hero sliders, vaccine products, news &amp; technical briefs, and customer inquiries.
            </p>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#172B45]">Admin Email</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@spvetbd.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#94A3B8] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#172B45]">Password</span>
              <div className="relative flex items-center">
                <Lock
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#94A3B8] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 p-1.5 text-[#64748B] hover:text-[#172B45] rounded-lg transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[13px] font-medium"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] focus-visible:ring-offset-2 transition-colors shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In to Admin Panel</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
