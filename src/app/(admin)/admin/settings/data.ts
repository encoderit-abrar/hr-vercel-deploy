export interface GeneralSettings {
  platformAddress: string;
  logoFile?: File;
  timezone: string;
  dateFormat: string;
  itemsPerPage: string;
  sessionTimeout: string;
  requireEmailVerification: boolean;
  enableTwoFactorAuth: boolean;
}

export const TIMEZONE_OPTIONS = [
  "Eastern Time (US & Canada)",
  "Central Time (US & Canada)",
  "Mountain Time (US & Canada)",
  "Pacific Time (US & Canada)",
  "UTC",
].map((label) => ({ value: label, label }));

export const DATE_FORMAT_OPTIONS = [
  { value: "MMM d, yyyy", label: "May 12, 2024" },
  { value: "MM/dd/yyyy", label: "05/12/2024" },
  { value: "dd/MM/yyyy", label: "12/05/2024" },
  { value: "yyyy-MM-dd", label: "2024-05-12" },
];

export const ITEMS_PER_PAGE_OPTIONS = ["10", "25", "50", "100"].map(
  (label) => ({ value: label, label }),
);

export const SESSION_TIMEOUT_OPTIONS = [
  "15 minutes",
  "30 minutes",
  "1 hour",
  "4 hours",
  "Never",
].map((label) => ({ value: label, label }));

export interface NotificationEventSetting {
  id: string;
  label: string;
  description: string;
  emailEnabled: boolean;
  inAppEnabled: boolean;
}

export type DigestFrequency = "Instant" | "Daily digest" | "Weekly digest";

export interface NotificationSettings {
  events: NotificationEventSetting[];
  digestFrequency: DigestFrequency;
}

export const DIGEST_FREQUENCY_OPTIONS: { value: DigestFrequency; label: string }[] = [
  { value: "Instant", label: "Instant" },
  { value: "Daily digest", label: "Daily digest" },
  { value: "Weekly digest", label: "Weekly digest" },
];

export type EmailProvider = "SMTP" | "SendGrid" | "Amazon SES";
export type SmsProvider = "Twilio" | "Other";

export interface EmailSmsSettings {
  emailProvider: EmailProvider;
  senderName: string;
  senderEmail: string;
  replyToEmail: string;
  smtpHost: string;
  smtpPort: string;
  smtpUsername: string;
  smtpPassword: string;
  emailNotificationsEnabled: boolean;
  smsProvider: SmsProvider;
  smsAccountSid: string;
  smsAuthToken: string;
  smsSenderId: string;
  smsNotificationsEnabled: boolean;
}

export const EMAIL_PROVIDER_OPTIONS: { value: EmailProvider; label: string }[] = [
  { value: "SMTP", label: "Custom SMTP" },
  { value: "SendGrid", label: "SendGrid" },
  { value: "Amazon SES", label: "Amazon SES" },
];

export const SMS_PROVIDER_OPTIONS: { value: SmsProvider; label: string }[] = [
  { value: "Twilio", label: "Twilio" },
  { value: "Other", label: "Other" },
];

export interface SocialLinks {
  facebookUrl: string;
  facebookVisible: boolean;
  twitterUrl: string;
  twitterVisible: boolean;
  linkedinUrl: string;
  linkedinVisible: boolean;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  published: boolean;
}

export interface MaintenanceSettings {
  enabled: boolean;
  message: string;
  scheduledStart?: Date;
  scheduledEnd?: Date;
  allowAdminAccess: boolean;
}

export interface SystemSettings {
  general: GeneralSettings;
  notifications: NotificationSettings;
  emailSms: EmailSmsSettings;
  social: SocialLinks;
  faqs: FaqEntry[];
  privacyPolicyHtml: string;
  privacyPolicyUpdatedAt: string;
  maintenance: MaintenanceSettings;
}

export const INITIAL_SETTINGS: SystemSettings = {
  general: {
    platformAddress: "120 Wellness Ave, Suite 300, Boston, MA 02110",
    timezone: "Eastern Time (US & Canada)",
    dateFormat: "MMM d, yyyy",
    itemsPerPage: "25",
    sessionTimeout: "30 minutes",
    requireEmailVerification: true,
    enableTwoFactorAuth: true,
  },
  notifications: {
    events: [
      {
        id: "new-tenant-signup",
        label: "New Tenant Signup",
        description: "A new organization registers on the platform",
        emailEnabled: true,
        inAppEnabled: true,
      },
      {
        id: "billing-failure",
        label: "Subscription / Billing Failure",
        description: "A tenant's payment fails or a subscription lapses",
        emailEnabled: true,
        inAppEnabled: true,
      },
      {
        id: "trial-ending",
        label: "Trial Ending Soon",
        description: "A tenant's trial period is about to expire",
        emailEnabled: true,
        inAppEnabled: false,
      },
      {
        id: "system-health",
        label: "System Health / Uptime Alert",
        description: "Platform infrastructure reports degraded performance",
        emailEnabled: true,
        inAppEnabled: true,
      },
      {
        id: "security-alert",
        label: "Security Alert",
        description: "Failed login spikes or suspicious account activity",
        emailEnabled: true,
        inAppEnabled: true,
      },
      {
        id: "ticket-sla",
        label: "Support Ticket SLA Breach",
        description: "A critical-priority ticket is at risk of missing SLA",
        emailEnabled: true,
        inAppEnabled: true,
      },
      {
        id: "compliance-flag",
        label: "Compliance / Audit Flag",
        description: "An automated compliance check flags an issue",
        emailEnabled: false,
        inAppEnabled: true,
      },
    ],
    digestFrequency: "Instant",
  },
  emailSms: {
    emailProvider: "SMTP",
    senderName: "MediFlow Care",
    senderEmail: "no-reply@mediflowcare.com",
    replyToEmail: "hello@mediflowcare.com",
    smtpHost: "smtp.mediflowcare.com",
    smtpPort: "587",
    smtpUsername: "smtp-user",
    smtpPassword: "",
    emailNotificationsEnabled: true,
    smsProvider: "Twilio",
    smsAccountSid: "",
    smsAuthToken: "",
    smsSenderId: "MediFlow",
    smsNotificationsEnabled: false,
  },
  social: {
    facebookUrl: "",
    facebookVisible: true,
    twitterUrl: "",
    twitterVisible: true,
    linkedinUrl: "",
    linkedinVisible: true,
  },
  faqs: [
    {
      id: "faq-1",
      question: "Is there really a free trial?",
      answer:
        "Yes — every plan starts with a full 30-day trial. No credit card required and no obligation to continue.",
      published: true,
    },
    {
      id: "faq-2",
      question: "Can I switch plans later?",
      answer:
        "Absolutely. Upgrade or downgrade at any time and we'll pro-rate the difference automatically.",
      published: true,
    },
    {
      id: "faq-3",
      question: "Is my data secure?",
      answer:
        "All data is encrypted in transit and at rest, with role-based access and full audit trails as standard.",
      published: true,
    },
    {
      id: "faq-4",
      question: "Do you help with onboarding?",
      answer:
        "Yes. Every provider gets guided setup, data import and training so you're live in days, not months.",
      published: true,
    },
  ],
  privacyPolicyHtml:
    "<p>MediFlow Care (\"we\", \"our\", \"us\") is committed to protecting the privacy and security of personal and health information processed through our platform.</p><p>This policy describes what information we collect, how it is used, and the rights available to tenants, staff, and clients under HIPAA and PIPEDA.</p>",
  privacyPolicyUpdatedAt: "May 12, 2024",
  maintenance: {
    enabled: false,
    message:
      "MediFlow Care is currently undergoing scheduled maintenance. We'll be back shortly.",
    allowAdminAccess: true,
  },
};
