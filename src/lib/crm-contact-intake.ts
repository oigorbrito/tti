import { ConsentStatus, Prisma } from '@prisma/client';
import prisma from '@/lib/prisma';
import { normalizeE164 } from '@/lib/digital-manager/domain';

export type CrmContactIntakeInput = {
  companyAccountId: string;
  name: string;
  phone?: string | null;
  email?: string | null;
  type?: Prisma.CrmContactCreateInput['type'];
  stage?: Prisma.CrmContactCreateInput['stage'];
  source?: string | null;
  desiredLocation?: string | null;
  desiredRoomCount?: string | null;
  budgetMin?: number | null;
  budgetMax?: number | null;
  notes?: string | null;
  consentStatus?: ConsentStatus;
  assignedMemberId?: string | null;
  sourceConversationId?: string | null;
};

export type CrmContactIntakeResult = {
  contact: {
    id: string;
    companyAccountId: string;
    assignedMemberId: string | null;
    sourceConversationId: string | null;
    phone: string | null;
    phoneNormalized: string | null;
    email: string | null;
    source: string | null;
  };
  created: boolean;
  resolvedBy: 'sourceConversationId' | 'phoneNormalized' | 'phone' | 'email' | 'created';
};

type CrmContactDb = Prisma.TransactionClient | typeof prisma;

function normalizePhone(value: string | null | undefined) {
  if (!value) return null;
  const normalized = normalizeE164(value);
  return normalized || null;
}

function sanitizeText(value: string | null | undefined) {
  return value?.trim() || null;
}

export async function createOrResolveCrmContact(
  input: CrmContactIntakeInput,
  db: CrmContactDb = prisma
): Promise<CrmContactIntakeResult> {
  const phone = sanitizeText(input.phone);
  const phoneNormalized = normalizePhone(phone);
  const email = sanitizeText(input.email)?.toLowerCase() || null;
  const sourceConversationId = sanitizeText(input.sourceConversationId);

  const baseSelect = {
    id: true,
    companyAccountId: true,
    assignedMemberId: true,
    sourceConversationId: true,
    phone: true,
    phoneNormalized: true,
    email: true,
    source: true,
  } as const;

  async function mergeExisting(
    existing: typeof baseSelect & { id: string },
    resolvedBy: CrmContactIntakeResult['resolvedBy']
  ): Promise<CrmContactIntakeResult> {
    const nextSourceConversationId =
      existing.sourceConversationId || sourceConversationId;
    const nextPhoneNormalized =
      existing.phoneNormalized || phoneNormalized;
    const nextPhone = existing.phone || phone;
    const nextEmail = existing.email || email;
    const shouldUpdate =
      (input.assignedMemberId && !existing.assignedMemberId) ||
      (sourceConversationId && !existing.sourceConversationId) ||
      (!existing.phoneNormalized && phoneNormalized) ||
      (!existing.phone && phone) ||
      (!existing.email && email);

    if (shouldUpdate) {
      const updated = await db.crmContact.update({
        where: { id: existing.id },
        data: {
          ...(input.assignedMemberId && !existing.assignedMemberId
            ? { assignedMemberId: input.assignedMemberId }
            : {}),
          ...(sourceConversationId && !existing.sourceConversationId
            ? { sourceConversationId }
            : {}),
          ...(nextPhone && !existing.phone ? { phone: nextPhone } : {}),
          ...(nextPhoneNormalized && !existing.phoneNormalized
            ? { phoneNormalized: nextPhoneNormalized }
            : {}),
          ...(nextEmail && !existing.email ? { email: nextEmail }
            : {}),
        },
        select: baseSelect,
      });
      return {
        contact: updated,
        created: false,
        resolvedBy,
      };
    }

    return {
      contact: {
        ...existing,
        sourceConversationId: nextSourceConversationId,
        phoneNormalized: nextPhoneNormalized,
        phone: nextPhone,
        email: nextEmail,
      },
      created: false,
      resolvedBy,
    };
  }

  if (sourceConversationId) {
    const existing = await db.crmContact.findUnique({
      where: {
        companyAccountId_sourceConversationId: {
          companyAccountId: input.companyAccountId,
          sourceConversationId,
        },
      },
      select: baseSelect,
    });
    if (existing) {
      return mergeExisting(existing, 'sourceConversationId');
    }
  }

  if (phoneNormalized) {
    const existing = await db.crmContact.findFirst({
      where: {
        companyAccountId: input.companyAccountId,
        phoneNormalized,
      },
      select: baseSelect,
      orderBy: { updatedAt: 'desc' },
    });
    if (existing) {
      return mergeExisting(existing, 'phoneNormalized');
    }
  }

  if (phone) {
    const existing = await db.crmContact.findFirst({
      where: {
        companyAccountId: input.companyAccountId,
        phone,
      },
      select: baseSelect,
      orderBy: { updatedAt: 'desc' },
    });
    if (existing) {
      return mergeExisting(existing, 'phone');
    }
  }

  if (email) {
    const existing = await db.crmContact.findFirst({
      where: {
        companyAccountId: input.companyAccountId,
        email,
      },
      select: baseSelect,
      orderBy: { updatedAt: 'desc' },
    });
    if (existing) {
      return mergeExisting(existing, 'email');
    }
  }

  const created = await db.crmContact.create({
    data: {
      companyAccountId: input.companyAccountId,
      assignedMemberId: input.assignedMemberId || null,
      sourceConversationId,
      name: input.name,
      phone,
      phoneNormalized,
      email,
      type: input.type || 'BUYER',
      stage: input.stage || 'NEW',
      source: sanitizeText(input.source),
      desiredLocation: sanitizeText(input.desiredLocation),
      desiredRoomCount: sanitizeText(input.desiredRoomCount),
      budgetMin: input.budgetMin ?? null,
      budgetMax: input.budgetMax ?? null,
      notes: sanitizeText(input.notes),
      consentStatus: input.consentStatus || ConsentStatus.UNKNOWN,
      consentUpdatedAt:
        input.consentStatus && input.consentStatus !== ConsentStatus.UNKNOWN
          ? new Date()
          : null,
    },
    select: baseSelect,
  });

  return {
    contact: created,
    created: true,
    resolvedBy: 'created',
  };
}

export async function recordCrmContactCreatedActivity(input: {
  companyAccountId: string;
  contactId: string;
  description: string;
}, db: CrmContactDb = prisma) {
  await db.crmActivity.create({
    data: {
      companyAccountId: input.companyAccountId,
      contactId: input.contactId,
      type: 'CONTACT_CREATED',
      title: 'Yeni müşteri CRM’e eklendi',
      description: input.description,
    },
  });
}
