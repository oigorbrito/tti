import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

const mocks = vi.hoisted(() => ({
  requirePrincipal: vi.fn(),
  contactFindFirst: vi.fn(),
  propertyFindFirst: vi.fn(),
  matchFindFirst: vi.fn(),
  taskFindUnique: vi.fn(),
  taskCreate: vi.fn(),
  activityCreate: vi.fn(),
}));

vi.mock('@/lib/fabrika-session', () => ({
  FabrikaSessionError: class FabrikaSessionError extends Error {},
  FabrikaForbiddenError: class FabrikaForbiddenError extends Error {},
  requireFabrikaPrincipal: mocks.requirePrincipal,
}));

vi.mock('@/lib/fabrika-workspace-sync', () => ({
  syncLegacyModulesToWorkspace: vi.fn(),
}));

vi.mock('@/lib/company-members', () => ({
  CompanyMemberValidationError: class CompanyMemberValidationError extends Error {
    statusCode = 400;
  },
  companyMemberOperationalFieldsSchema: { shape: {} },
  createCompanyMemberAccount: vi.fn(),
  resetCompanyMemberCredentials: vi.fn(),
  setCompanyMemberActive: vi.fn(),
  updateCompanyMemberProfile: vi.fn(),
}));

vi.mock('@/lib/crm-intelligence', () => ({ calculateCrmScore: vi.fn() }));

vi.mock('@/lib/prisma', () => ({
  default: {
    crmContact: {
      findUnique: mocks.contactFindFirst,
      findFirst: mocks.contactFindFirst,
      findMany: vi.fn().mockResolvedValue([]),
    },
    crmProperty: {
      findFirst: mocks.propertyFindFirst,
      findMany: vi.fn().mockResolvedValue([]),
    },
    crmMatch: {
      findFirst: mocks.matchFindFirst,
      findMany: vi.fn().mockResolvedValue([]),
    },
    crmTask: {
      findUnique: mocks.taskFindUnique,
      create: mocks.taskCreate,
      findMany: vi.fn().mockResolvedValue([]),
    },
    crmActivity: {
      create: mocks.activityCreate,
      findMany: vi.fn().mockResolvedValue([]),
    },
    companyAccount: {
      findUniqueOrThrow: vi.fn().mockResolvedValue({
        id: 'company-a',
        companyName: 'Akar Group',
        brandLogoData: null,
        ownerName: 'Efe',
        ownerEmail: null,
        slug: 'akar',
        subscriptionPlan: 'PRO',
        subscriptionStatus: 'ACTIVE',
        subscriptionEndsAt: null,
        workspaceEnabled: true,
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
      }),
    },
    companyMember: {
      findFirst: vi.fn().mockResolvedValue({ id: 'member-a' }),
      findMany: vi.fn().mockResolvedValue([]),
    },
    crmDeal: { findMany: vi.fn().mockResolvedValue([]) },
    crmPropertyMedia: {
      findFirst: vi.fn(),
      updateMany: vi.fn(),
      update: vi.fn(),
      create: vi.fn(),
    },
    managerAuditLog: { create: vi.fn() },
    operationEvent: { findUnique: vi.fn(), create: vi.fn() },
    $transaction: vi.fn(),
  },
}));

import { POST } from './workspace/route';

describe('workspace create-match-task', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requirePrincipal.mockResolvedValue({
      type: 'OWNER',
      account: { id: 'company-a' },
      member: { id: 'member-a' },
      permissions: {
        canManageTeam: true,
        canManageSecrets: true,
        canViewSubscription: true,
        canEditReports: true,
      },
    });
    mocks.matchFindFirst.mockResolvedValue({
      id: 'match-a',
      score: 87,
      reasons: ['Bölge tercihi eşleşiyor', 'Bütçe aralığında'],
      contact: { id: 'contact-a', name: 'Aylin Kaya', phone: '+905551112233' },
      property: {
        id: 'property-a',
        title: 'Deniz manzaralı daire',
        location: 'Alanya / Oba',
        roomCount: '3+1',
        price: 6500000,
      },
    });
    mocks.taskFindUnique.mockResolvedValue(null);
    mocks.taskCreate.mockResolvedValue({ id: 'task-a' });
    mocks.activityCreate.mockResolvedValue({ id: 'activity-a' });
  });

  it('creates a task from match context and preserves contact/property links', async () => {
    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-task',
          matchId: 'match-a',
          title: 'Takip görüşmesi',
          dueAt: '2026-08-15T10:00:00.000Z',
          assignedMemberId: 'member-a',
        }),
      })
    );

    expect(response.status).toBe(200);
    expect(mocks.matchFindFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'match-a', companyAccountId: 'company-a' },
      })
    );
    expect(mocks.taskCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          companyAccountId: 'company-a',
          contactId: 'contact-a',
          propertyId: 'property-a',
          assignedMemberId: 'member-a',
          title: 'Takip görüşmesi',
          idempotencyKey: 'match-task:match-a',
        }),
      })
    );
    expect(mocks.activityCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          companyAccountId: 'company-a',
          contactId: 'contact-a',
          propertyId: 'property-a',
          type: 'MATCH_TASK_CREATED',
        }),
      })
    );
  });

  it('rejects cross-account match ids', async () => {
    mocks.matchFindFirst.mockResolvedValue(null);

    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'create-match-task', matchId: 'match-other' }),
      })
    );

    expect(response.status).toBe(404);
    expect(mocks.taskCreate).not.toHaveBeenCalled();
  });

  it('is idempotent on retry via match task key', async () => {
    mocks.taskFindUnique.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: 'task-a' });

    await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'create-match-task', matchId: 'match-a' }),
      })
    );

    await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'create-match-task', matchId: 'match-a' }),
      })
    );

    expect(mocks.taskCreate).toHaveBeenCalledTimes(1);
  });
});
