'use client';

import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_CONTACT, VACCINE_PRODUCTS, type VaccineProduct } from '@/lib/vet-data';
import { validateInquiryInput } from '@/lib/catalog-helpers';
import { useInquiryCategory } from './InquiryContext';
import MotionReveal from './MotionReveal';

interface ContactSectionProps {
  products?: VaccineProduct[];
}

export default function ContactSection({
  products = VACCINE_PRODUCTS,
}: ContactSectionProps) {
  const { selectedCategory, setSelectedCategory, prefillNote, setPrefillNote } =
    useInquiryCategory();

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
  const [copiedOffice, setCopiedOffice] = useState<'company' | 'head' | null>(null);

  useEffect(() => {
    if (prefillNote) {
      setDetails((prev) => (prev.trim() ? prev : prefillNote));
      setPrefillNote('');
    }
  }, [prefillNote, setPrefillNote]);

  const handleCopyAddress = async (key: 'company' | 'head', address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedOffice(key);
      window.setTimeout(() => setCopiedOffice(null), 2500);
    } catch {
      setCopiedOffice(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setConfirmation(null);

    const validationError = validateInquiryInput({ fullName, email, details });
    if (validationError) {
      setErrorMsg(validationError);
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
    <section id="contact" className="scroll-mt-24 bg-white py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Info + Dhaka Visual + Office Cards */}
        <MotionReveal className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold tracking-wide text-[#1266B3]">Contact Us</p>
            <h2 className="font-[var(--font-display)] text-[28px] md:text-[36px] leading-[1.22] tracking-tight font-bold text-[#172B45] text-balance">
              Get in Touch With Our Dhaka Offices
            </h2>
            <p className="text-[16px] leading-[1.6] text-[#475569]">
              Reach SP Vet Care Limited at our Company Office or Head Office for vaccine specifications, cold-chain orders, and veterinary support.
            </p>
          </div>

          {/* Office Location Cards */}
          <div className="flex flex-col gap-4">
            {/* Company Office */}
            <div className="rounded-2xl border border-[#E2EAF2] bg-[#EAF5FF] p-5 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#073B75]">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-[var(--font-display)] text-[16px] font-semibold text-[#172B45]">
                    {COMPANY_CONTACT.companyOffice.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyAddress('company', COMPANY_CONTACT.companyOffice.address)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#CBD5E1] text-[12px] font-semibold text-[#172B45] hover:bg-[#F4F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors shrink-0 whitespace-nowrap"
                >
                  {copiedOffice === 'company' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[15px] leading-[1.55] text-[#172B45]">
                {COMPANY_CONTACT.companyOffice.address}
              </p>
            </div>

            {/* Head Office */}
            <div className="rounded-2xl border border-[#E2EAF2] bg-[#F4F8FC] p-5 flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#073B75]">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-[var(--font-display)] text-[16px] font-semibold text-[#172B45]">
                    {COMPANY_CONTACT.headOffice.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyAddress('head', COMPANY_CONTACT.headOffice.address)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#CBD5E1] text-[12px] font-semibold text-[#172B45] hover:bg-[#F4F8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] transition-colors shrink-0 whitespace-nowrap"
                >
                  {copiedOffice === 'head' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[15px] leading-[1.55] text-[#172B45]">
                {COMPANY_CONTACT.headOffice.address}
              </p>
            </div>
          </div>

          {/* Direct Phone & Email */}
          <div className="flex flex-col gap-4 pt-1">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-[#172B45]">Telephone</span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] leading-[1.5] text-[#475569] tabular-nums">
                  {COMPANY_CONTACT.phones.map((num, idx) => (
                    <React.Fragment key={num}>
                      <a href={`tel:${num}`} className="hover:text-[#1266B3] transition-colors">
                        {num}
                      </a>
                      {idx < COMPANY_CONTACT.phones.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#EAF5FF] text-[#1266B3] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-[#172B45]">Email</span>
                <div className="flex flex-col gap-0.5 text-[15px] leading-[1.5] text-[#475569]">
                  {COMPANY_CONTACT.emails.map((addr) => (
                    <a
                      key={addr}
                      href={`mailto:${addr}`}
                      className="hover:text-[#1266B3] transition-colors"
                    >
                      {addr}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Right Inquiry Form */}
        <MotionReveal delay={0.08} className="lg:col-span-7">
          <form
            id="inquiry-form"
            onSubmit={handleSubmit}
            noValidate
            className="scroll-mt-28 bg-white rounded-2xl border border-[#E2EAF2] p-6 md:p-8 shadow-sm flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <h3 className="font-[var(--font-display)] text-[20px] font-semibold text-[#172B45]">
                Send a Business Inquiry
              </h3>
              <p className="text-[14px] text-[#475569]">
                Our Dhaka commercial and veterinary support team responds within one business day.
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
                  className="w-full px-4 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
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
                  placeholder="Company, hatchery, or farm name"
                  className="w-full px-4 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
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
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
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
                  className="w-full px-4 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-[13px] font-semibold text-[#172B45]">
                Vaccine / Topic of Interest
              </span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
              >
                <option value="General Inquiry">General Business / Distribution Inquiry</option>
                <option value="Cold Chain & Storage Support">
                  Cold Chain &amp; Storage Support
                </option>
                <option value="Investor Relations">Investor &amp; Growth Partnership</option>
                {products.map((vaccine) => (
                  <option key={vaccine.id} value={vaccine.name}>
                    {vaccine.name}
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
                placeholder="Tell us about the vaccines, dose quantities, cold-chain delivery district, or veterinary consultation you need..."
                className="w-full px-4 py-3 rounded-xl bg-white text-[#172B45] border border-[#CBD5E1] placeholder:text-[#64748B] text-[15px] focus:border-[#1266B3] focus:ring-2 focus:ring-[#1266B3]/20 focus:outline-none transition-colors"
              />
            </label>

            {errorMsg && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[14px] font-medium"
              >
                {errorMsg}
              </div>
            )}

            {confirmation && (
              <div
                role="status"
                className="px-4 py-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[14px] font-medium"
              >
                Thank you. Inquiry{' '}
                <span className="font-semibold tabular-nums">{confirmation.referenceId}</span> (
                {confirmation.category}) has been recorded for our Dhaka team.
              </div>
            )}

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1266B3] text-white text-[15px] font-semibold hover:bg-[#073B75] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap"
              >
                <span>{submitting ? 'Submitting...' : 'Send Inquiry'}</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </MotionReveal>
      </div>
    </section>
  );
}
