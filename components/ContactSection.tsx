'use client';

import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '@/lib/vet-data';
import { useInquiryCategory } from './InquiryContext';

const OFFICE_ADDRESS = '382, H/3 E Nakhalpara Rd, Dhaka 1215, Bangladesh';

export default function ContactSection() {
  const { selectedCategory, setSelectedCategory } = useInquiryCategory();

  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    category: string;
  } | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_ADDRESS);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setConfirmation(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }

    if (details.trim().length < 10) {
      setErrorMsg('Please provide at least a short summary of your inquiry (10+ characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          organization: organization.trim(),
          email: email.trim(),
          phone: phone.trim(),
          category: selectedCategory,
          details: details.trim(),
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        referenceId?: string;
        summary?: { category: string };
      };

      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit inquiry. Please try again.');
        return;
      }

      setConfirmation({
        referenceId: data.referenceId || 'SPV-2026',
        category: data.summary?.category || selectedCategory,
      });
      setFullName('');
      setOrganization('');
      setEmail('');
      setPhone('');
      setDetails('');
    } catch {
      setErrorMsg('Network error while sending inquiry. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Info + Office Card */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">Contact Us</p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              Get in Touch With Our Dhaka Office
            </h2>
            <p className="text-[16px] leading-[1.6] text-[#475569]">
              Reach our corporate and distribution team for product specifications, wholesale inquiries, and partnership discussions.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-[#172B45]">Corporate Address</span>
                <span className="text-[15px] leading-[1.5] text-[#475569]">{OFFICE_ADDRESS}</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-[#172B45]">Telephone</span>
                <a
                  href="tel:+88023429830440"
                  className="text-[15px] leading-[1.5] text-[#475569] hover:text-[#1266B3] tabular-nums transition-colors"
                >
                  +880 2-3429830440
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-[#172B45]">Email</span>
                <a
                  href="mailto:info@spvet-bd.com"
                  className="text-[15px] leading-[1.5] text-[#475569] hover:text-[#1266B3] transition-colors"
                >
                  info@spvet-bd.com
                </a>
              </div>
            </div>
          </div>

          {/* Dhaka Head Office Card */}
          <div className="rounded-xl border border-[#E2EAF2] bg-[#EAF5FF] p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[#073B75]">
                <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-[var(--font-display)] text-[17px] font-semibold text-[#172B45]">
                  Nakhalpara, Tejgaon, Dhaka 1215
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] text-[12px] font-semibold text-[#172B45] hover:bg-[#F4F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors shrink-0 whitespace-nowrap"
              >
                {copiedAddress ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[14px] leading-[1.6] text-[#334155]">
              Head Office &amp; Central Veterinary Distribution Desk · Business Hours: Saturday – Thursday, 9:00 AM – 6:00 PM BST.
            </p>
          </div>
        </div>

        {/* Right Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            id="inquiry-form"
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-xl border border-[#E2EAF2] p-6 md:p-8 shadow-sm flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <h3 className="font-[var(--font-display)] text-[20px] font-semibold text-[#172B45]">
                Send a Business Inquiry
              </h3>
              <p className="text-[14px] text-[#475569]">
                Our Dhaka commercial and technical team responds within one business day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-[13px] font-semibold text-[#172B45]">Full Name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-[13px] font-semibold text-[#172B45]">
                  Organization / Farm Name
                </span>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or farm name"
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-[13px] font-semibold text-[#172B45]">Business Email</span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-[#64748B] absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-[13px] font-semibold text-[#172B45]">Phone Number</span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="w-full px-4 py-3 rounded-lg bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-[13px] font-semibold text-[#172B45]">Product Category</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white text-[#172B45] border border-[#CBD5E1] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
              >
                <option value="General Inquiry">General Business / Partnership Inquiry</option>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.title}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-[13px] font-semibold text-[#172B45]">Inquiry Details</span>
              <textarea
                id="inquiry-details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell us about the product categories, volumes, or technical support you need..."
                className="w-full px-4 py-3 rounded-lg bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
              />
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="px-4 py-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[14px] font-medium"
              >
                {errorMsg}
              </div>
            )}

            {confirmation && (
              <div
                role="status"
                className="px-4 py-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[14px] font-medium"
              >
                Thank you. Inquiry <span className="font-semibold tabular-nums">{confirmation.referenceId}</span> ({confirmation.category}) has been recorded for our Dhaka team.
              </div>
            )}

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap"
              >
                <span>{submitting ? 'Submitting...' : 'Send Inquiry'}</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
