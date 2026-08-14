import { NextResponse } from 'next/server';
import { z } from 'zod';
import { ConsentStatus } from '@prisma/client';
import {
  createOrResolveCrmContact,
  recordCrmContactCreatedActivity,
} from '@/lib/crm-contact-intake';

const rateLimitMap = new Map<string, { count: number; timestamp: number }>();

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().min(8).max(40),
  message: z.string().trim().min(10).max(5000),
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') ?? '127.0.0.1';
    const now = Date.now();
    const limit = 5;
    const windowMs = 60_000;
    const userLimits = rateLimitMap.get(ip) || { count: 0, timestamp: now };

    if (now - userLimits.timestamp > windowMs) {
      userLimits.count = 1;
      userLimits.timestamp = now;
    } else {
      userLimits.count += 1;
      if (userLimits.count > limit) {
        return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
      }
    }
    rateLimitMap.set(ip, userLimits);

    const parsed = contactSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Geçersiz form.' },
        { status: 400 }
      );
    }

    const companyAccountId = process.env.PUBLIC_CONTACT_COMPANY_ACCOUNT_ID;
    if (!companyAccountId) {
      throw new Error('Public contact intake is not configured.');
    }

    const contact = await createOrResolveCrmContact({
      companyAccountId,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      source: 'WEB_FORM',
      notes: parsed.data.message,
      consentStatus: ConsentStatus.UNKNOWN,
    });

    if (contact.created) {
      await recordCrmContactCreatedActivity({
        companyAccountId: contact.contact.companyAccountId,
        contactId: contact.contact.id,
        description: parsed.data.name,
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Talebiniz başarıyla alındı.',
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ error: 'İşlem başarısız.' }, { status: 500 });
  }
}
