import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

const mocks = vi.hoisted(() => ({
  requirePrincipal: vi.fn(),
  contactFindFirst: vi.fn(),
  propertyFindFirst: vi.fn(),
  matchFindFirst: vi.fn(),
  conversationFindFirst: vi.fn(),
  appointmentFindFirst: vi.fn(),
  appointmentCreate: vi.fn(),
  viewingWorkflowFindUnique: vi.fn(),
  taskFindUnique: vi.fn(),
  taskCreate: vi.fn(),
  activityCreate: vi.fn(),
  memberFindFirst: vi.fn(),
  createViewingWorkflow: vi.fn(),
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

vi.mock('@/lib/viewing-workflow/service', () => ({
  createViewingWorkflow: mocks.createViewingWorkflow,
}));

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
    customerConversation: {
      findFirst: mocks.conversationFindFirst,
    },
    appointmentRequest: {
      findFirst: mocks.appointmentFindFirst,
      create: mocks.appointmentCreate,
    },
    viewingWorkflow: {
      findUnique: mocks.viewingWorkflowFindUnique,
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
      findFirst: mocks.memberFindFirst,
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

const futureAt = (hours: number) =>
  new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();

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
      contact: {
        id: 'contact-a',
        name: 'Aylin Kaya',
        phone: '+905551112233',
        sourceConversationId: 'conversation-a',
      },
      property: {
        id: 'property-a',
        title: 'Deniz manzaralı daire',
        location: 'Alanya / Oba',
        roomCount: '3+1',
        price: 6500000,
      },
    });
    mocks.conversationFindFirst.mockResolvedValue({ id: 'conversation-a' });
    mocks.memberFindFirst.mockResolvedValue({ id: 'member-a' });
    mocks.appointmentFindFirst.mockResolvedValue(null);
    mocks.appointmentCreate.mockResolvedValue({ id: 'appointment-a' });
    mocks.viewingWorkflowFindUnique.mockResolvedValue(null);
    mocks.taskFindUnique.mockResolvedValue(null);
    mocks.taskCreate.mockResolvedValue({ id: 'task-a' });
    mocks.activityCreate.mockResolvedValue({ id: 'activity-a' });
    mocks.createViewingWorkflow.mockResolvedValue({
      workflow: { id: 'workflow-a' },
      duplicate: false,
    });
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

  it('creates a viewing handoff from match context and preserves appointment/workflow inputs', async () => {
    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: futureAt(24),
          assignedMemberId: 'member-a',
          note: 'Öğleden sonra uygun.',
        }),
      })
    );

    expect(response.status).toBe(200);
    expect(mocks.matchFindFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'match-a', companyAccountId: 'company-a' },
      })
    );
    expect(mocks.appointmentCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          companyAccountId: 'company-a',
          conversationId: 'conversation-a',
          contactId: 'contact-a',
          propertyId: 'property-a',
          assignedMemberId: 'member-a',
          customerName: 'Aylin Kaya',
          customerPhone: '+905551112233',
          timezone: 'Europe/Istanbul',
          status: 'PENDING',
          patronNote: 'Öğleden sonra uygun.',
        }),
      })
    );
    expect(mocks.createViewingWorkflow).toHaveBeenCalledWith(
      expect.objectContaining({
        companyAccountId: 'company-a',
        conversationId: 'conversation-a',
        contactId: 'contact-a',
        propertyId: 'property-a',
        appointmentRequestId: 'appointment-a',
        provider: 'WORKSPACE',
        assignedMemberId: 'member-a',
        customerMessage: 'Öğleden sonra uygun.',
      })
    );
    expect(mocks.activityCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          companyAccountId: 'company-a',
          contactId: 'contact-a',
          propertyId: 'property-a',
          type: 'VISIT_SCHEDULED',
        }),
      })
    );
  });

  it('rejects cross-account or missing conversation matches', async () => {
    mocks.matchFindFirst.mockResolvedValue({
      id: 'match-a',
      score: 87,
      reasons: [],
      contact: {
        id: 'contact-a',
        name: 'Aylin Kaya',
        phone: '+905551112233',
        sourceConversationId: null,
      },
      property: {
        id: 'property-a',
        title: 'Deniz manzaralı daire',
        location: 'Alanya / Oba',
        roomCount: '3+1',
        price: 6500000,
      },
    });

    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: futureAt(24),
        }),
      })
    );

    expect(response.status).toBe(409);
    expect(mocks.createViewingWorkflow).not.toHaveBeenCalled();
  });

  it('is idempotent on retry via viewing workflow key', async () => {
    mocks.viewingWorkflowFindUnique
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ id: 'workflow-a' });

    await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: futureAt(24),
        }),
      })
    );

    await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: futureAt(24),
        }),
      })
    );

    expect(mocks.appointmentCreate).toHaveBeenCalledTimes(1);
    expect(mocks.createViewingWorkflow).toHaveBeenCalledTimes(1);
  });

  it('creates a viewing without an assigned member (auto-assignment)', async () => {
    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: futureAt(24),
        }),
      })
    );

    expect(response.status).toBe(200);
    expect(mocks.appointmentCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          contactId: 'contact-a',
          propertyId: 'property-a',
          assignedMemberId: null,
        }),
      })
    );
    expect(mocks.createViewingWorkflow).toHaveBeenCalledWith(
      expect.objectContaining({ assignedMemberId: null })
    );
  });

  it('rejects an assigned member from another workspace', async () => {
    mocks.memberFindFirst.mockResolvedValue(null);

    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: futureAt(24),
          assignedMemberId: 'member-other',
        }),
      })
    );

    expect(response.status).toBe(404);
    expect(mocks.appointmentCreate).not.toHaveBeenCalled();
    expect(mocks.createViewingWorkflow).not.toHaveBeenCalled();
  });

  it('rejects a nonexistent or cross-account match', async () => {
    mocks.matchFindFirst.mockResolvedValue(null);

    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-other',
          scheduledAt: futureAt(24),
        }),
      })
    );

    expect(response.status).toBe(404);
    expect(mocks.appointmentCreate).not.toHaveBeenCalled();
    expect(mocks.createViewingWorkflow).not.toHaveBeenCalled();
  });

  it('rejects an invalid (past) scheduledAt', async () => {
    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        }),
      })
    );

    expect(response.status).toBe(409);
    expect(mocks.appointmentCreate).not.toHaveBeenCalled();
    expect(mocks.createViewingWorkflow).not.toHaveBeenCalled();
  });

  it('derives contact and property from the match, ignoring arbitrary ids', async () => {
    const response = await POST(
      new Request('https://app.test/api/fabrika/workspace', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          action: 'create-match-viewing',
          matchId: 'match-a',
          scheduledAt: futureAt(24),
          contactId: 'hacker-contact',
          propertyId: 'hacker-property',
        }),
      })
    );

    expect(response.status).toBe(200);
    expect(mocks.appointmentCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          contactId: 'contact-a',
          propertyId: 'property-a',
        }),
      })
    );
  });
});
