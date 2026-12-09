import { NextRequest, NextResponse } from 'next/server';
import { createClient as createSupabaseJsClient } from '@supabase/supabase-js';
import { validateInquiryInput } from '@/lib/catalog-helpers';

interface InquiryPayload {
  fullName?: string;
  organization?: string;
  email?: string;
  phone?: string;
  category?: string;
  details?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const category =
      typeof body.category === 'string' && body.category.trim()
        ? body.category.trim()
        : 'General Inquiry';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    const validationError = validateInquiryInput({ fullName, email, details });
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const referenceId = `SPV-2026-${randomSuffix}`;

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: 'Database configuration is missing on the server.' },
        { status: 500 }
      );
    }

    const supabase = createSupabaseJsClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error: insertError } = await supabase.from('contact_inquiries').insert({
      reference_id: referenceId,
      full_name: fullName,
      organization,
      email,
      phone,
      category,
      details,
      status: 'new',
      admin_notes: '',
    });

    if (insertError) {
      return NextResponse.json(
        { error: 'Unable to save inquiry at this moment. Please try again shortly.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        status: 'received',
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          fullName,
          organization: organization || 'Independent / Not specified',
          email,
          phone: phone || 'Not provided',
          category,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload. Please verify your inquiry details and try again.' },
      { status: 400 }
    );
  }
}
