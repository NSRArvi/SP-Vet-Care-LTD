import { NextRequest, NextResponse } from 'next/server';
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
    const category = typeof body.category === 'string' ? body.category.trim() : 'General Inquiry';
    const details = typeof body.details === 'string' ? body.details.trim() : '';

    const validationError = validateInquiryInput({ fullName, email, details });
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const timestampPart = Date.now().toString().slice(-6);
    const referenceId = `SPV-2026-${timestampPart}`;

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
