import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  operationalStatus: vi.fn(),
  resolveIdentity: vi.fn(),
  appointmentSignal: vi.fn(() => ({ requested: false, proposedDate: null, proposedTime: null })),
  conversationFindFirst: vi.fn(),
  conversationCreate: vi.fn(),
  conversationUpdate: vi.fn(),
  messageCreate: vi.fn(),
  messageUpdateMany: vi.fn(),
  messageFindFirst: vi.fn(),
  whatsappMessageCreate: vi.fn(),
  appointmentFindFirst: vi.fn(),
  appointmentCreate: vi.fn(),
  appointmentUpdate: vi.fn(),
  contactFindFirst: vi.fn(),
  notificationCreate: vi.fn(),
  queueMessage: vi.fn(),
  recordEvent: vi.fn(),
  intake: vi.fn(),
  viewingProperty: vi.fn(),
  orchestrateViewing: vi.fn(),
  saveOutgoing: vi.fn(),
  sendAssistant: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('@/lib/digital-manager/company-guard', () => ({
  getCompanyOperationalStatus: mocks.operationalStatus,
}));
vi.mock('@/lib/digital-manager/identity', () => ({
  resolveCompanyPhoneIdentity: mocks.resolveIdentity,
}));
vi.mock('@/lib/crm-contact-intake', () => ({
  createOrResolveCrmContact: mocks.intake,
}));
vi.mock('@/lib/prisma', () => ({
  default: {
    $transaction: vi.fn(async (callback) =>
      callback({
        $queryRaw: vi.fn(),
        customerConversation: {
          findFirst: mocks.conversationFindFirst,
          create: mocks.conversationCreate,
          update: mocks.conversationUpdate,
        },
        conversationMessage: {
          create: mocks.messageCreate,
          updateMany: mocks.messageUpdateMany,
          findFirst: mocks.messageFindFirst,
        },
        whatsAppMessage: {
          create: mocks.whatsappMessageCreate,
        },
        appointmentRequest: {
          findFirst: mocks.appointmentFindFirst,
          create: mocks.appointmentCreate,
          update: mocks.appointmentUpdate,
        },
        crmContact: {
          findFirst: mocks.contactFindFirst,
        },
      })
    ),
    appointmentRequest: {
      findFirst: mocks.appointmentFindFirst,
      update: mocks.appointmentUpdate,
      create: mocks.appointmentCreate,
    },
    conversationMessage: {
      findFirst: mocks.messageFindFirst,
      updateMany: mocks.messageUpdateMany,
    },
    customerConversation: {
      findFirst: mocks.conversationFindFirst,
      create: mocks.conversationCreate,
      update: mocks.conversationUpdate,
    },
    whatsAppMessage: { create: mocks.whatsappMessageCreate },
    crmContact: { findFirst: mocks.contactFindFirst },
    whatsAppConfig: { findUnique: vi.fn() },
    whatsAppOutboxMessage: { findUnique: vi.fn() },
  },
}));
vi.mock('@/lib/assistant-messaging', () => ({
  saveOutgoingConversationMessage: mocks.saveOutgoing,
  sendAssistantWhatsAppMessage: mocks.sendAssistant,
}));
vi.mock('@/lib/fabrika-notifications', () => ({
  createCompanyNotification: mocks.notificationCreate,
}));
vi.mock('@/lib/customer-message', () => ({
  extractAppointmentSignal: mocks.appointmentSignal,
}));
vi.mock('@/lib/company-whatsapp', () => ({
  queueCompanyWhatsAppMessage: mocks.queueMessage,
}));
vi.mock('@/lib/digital-manager/employee-message', () => ({
  processVerifiedEmployeeWhatsAppMessage: vi.fn(),
}));
vi.mock('@/lib/digital-manager/owner-message', () => ({
  processVerifiedOwnerWhatsAppMessage: vi.fn(),
}));
vi.mock('@/lib/digital-manager/property-owner-message', () => ({
  processVerifiedPropertyOwnerWhatsAppMessage: vi.fn(),
}));
vi.mock('@/lib/digital-manager/events', () => ({
  recordOperationEvent: mocks.recordEvent,
}));
vi.mock('@/lib/viewing-workflow/service', () => ({
  processViewingInteractionReply: vi.fn(() => ({ handled: false })),
}));
vi.mock('@/lib/viewing-workflow/property-resolution.server', () => ({
  resolveViewingPropertyForMessage: mocks.viewingProperty,
}));
vi.mock('@/lib/viewing-workflow/property-resolution', () => ({
  propertyClarificationText: vi.fn(() => 'clarify'),
}));
vi.mock('@/lib/digital-manager/lead-orchestration', () => ({
  orchestrateCustomerViewingRequest: mocks.orchestrateViewing,
}));
vi.mock('@/lib/whatsapp-routing-policy', () => ({
  quotedOutboxIdentityContext: vi.fn(),
  shouldRunCustomerAutoReply: vi.fn(() => false),
}));
vi.mock('@/lib/assistant-property-context', () => ({
  loadAssistantPropertyContext: vi.fn(),
}));
vi.mock('@/lib/ai', () => ({
  callAI: vi.fn(),
  PROMPTS: { customerAssistant: vi.fn(() => 'prompt') },
}));
vi.mock('@/lib/whatsapp-operation-reply', () => ({
  buildViewingReplyReceipt: vi.fn(() => ({ kind: 'CONFIRMED', text: 'ok' })),
}));

import { processIncomingWhatsAppMessage } from './whatsapp-incoming';

describe('processIncomingWhatsAppMessage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.operationalStatus.mockResolvedValue({ allowed: true });
    mocks.resolveIdentity.mockResolvedValue({
      connectedCompanyNumber: null,
      resolution: { status: 'UNKNOWN', clarificationQuestion: 'who?' },
    });
    mocks.conversationFindFirst.mockResolvedValue(null);
    mocks.conversationCreate.mockResolvedValue({ id: 'conversation-a', messages: [] });
    mocks.conversationUpdate.mockResolvedValue({});
    mocks.messageCreate.mockResolvedValue({ id: 'message-a' });
    mocks.messageFindFirst.mockResolvedValue(null);
    mocks.whatsappMessageCreate.mockResolvedValue({});
    mocks.appointmentFindFirst.mockResolvedValue(null);
    mocks.contactFindFirst.mockResolvedValue(null);
    mocks.queueMessage.mockResolvedValue({});
    mocks.recordEvent.mockResolvedValue({});
    mocks.viewingProperty.mockResolvedValue({ status: 'UNKNOWN', candidates: [] });
  });

  it('converges a new WhatsApp lead into canonical contact intake', async () => {
    mocks.intake.mockResolvedValue({
      contact: {
        id: 'contact-a',
        companyAccountId: 'company-a',
        assignedMemberId: null,
        sourceConversationId: 'conversation-a',
        phone: '+905321234567',
        phoneNormalized: '+905321234567',
        email: null,
        source: 'WHATSAPP',
      },
      created: true,
      resolvedBy: 'created',
    });

    const result = await processIncomingWhatsAppMessage({
      companyAccountId: 'company-a',
      provider: 'WAHA',
      fromPhone: '+90 532 123 45 67',
      contactName: 'Lead A',
      text: 'Merhaba',
      providerMessageId: 'msg-1',
      messageType: 'text',
    });

    expect(result.conversationId).toBe('conversation-a');
    expect(mocks.intake).toHaveBeenCalledWith(
      expect.objectContaining({
        companyAccountId: 'company-a',
        name: 'Lead A',
        phone: '+905321234567',
        sourceConversationId: 'conversation-a',
        source: 'WHATSAPP',
        stage: 'CONTACTED',
      }),
      expect.any(Object)
    );
  });

  it('does not recreate contact on replayed inbound message', async () => {
    mocks.messageFindFirst.mockResolvedValue({
      id: 'message-a',
      conversationId: 'conversation-a',
      processingStatus: 'COMPLETED',
      conversation: { companyAccountId: 'company-a' },
    });

    const result = await processIncomingWhatsAppMessage({
      companyAccountId: 'company-a',
      provider: 'WAHA',
      fromPhone: '+90 532 123 45 67',
      contactName: 'Lead A',
      text: 'Merhaba',
      providerMessageId: 'msg-1',
      messageType: 'text',
    });

    expect(result.duplicate).toBe(true);
    expect(mocks.intake).not.toHaveBeenCalled();
  });

  it('keeps appointment flow available when a message requests a visit', async () => {
    mocks.appointmentSignal.mockReturnValue({
      requested: true,
      proposedDate: null,
      proposedTime: null,
    });
    mocks.conversationFindFirst.mockResolvedValue({
      id: 'conversation-a',
      companyAccountId: 'company-a',
      customerPhone: '+905321234567',
      customerName: 'Lead A',
      messages: [],
    });
    mocks.appointmentFindFirst.mockResolvedValue({
      id: 'appointment-a',
      conversationId: 'conversation-a',
      status: 'PENDING',
      proposedDate: null,
      proposedTime: null,
    });
    mocks.appointmentUpdate.mockResolvedValue({
      id: 'appointment-a',
      conversationId: 'conversation-a',
      status: 'PENDING',
      proposedDate: null,
      proposedTime: null,
    });
    mocks.intake.mockResolvedValue({
      contact: {
        id: 'contact-a',
        companyAccountId: 'company-a',
        assignedMemberId: null,
        sourceConversationId: 'conversation-a',
        phone: '+905321234567',
        phoneNormalized: '+905321234567',
        email: null,
        source: 'WHATSAPP',
      },
      created: false,
      resolvedBy: 'phoneNormalized',
    });

    await processIncomingWhatsAppMessage({
      companyAccountId: 'company-a',
      provider: 'WAHA',
      fromPhone: '+90 532 123 45 67',
      contactName: 'Lead A',
      text: 'Görüşme ayarlayalım',
      providerMessageId: 'msg-2',
      messageType: 'text',
    });

    expect(mocks.appointmentUpdate).toHaveBeenCalled();
  });
});
