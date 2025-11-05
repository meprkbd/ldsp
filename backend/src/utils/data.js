export const mockDocuments = [
  {
    id: "1",
    title: "Non-Disclosure Agreement (NDA)",
    type: "Confidentiality",
    summary:
      "Ensures both parties maintain confidentiality regarding shared business information.",
    uploadedBy: "legal-team@technova.com",
    date: "2025-09-15",
  },
  {
    id: "2",
    title: "Service Agreement",
    type: "Contract",
    summary:
      "Outlines scope of digital marketing services and payment terms between two companies.",
    uploadedBy: "contracts@bluesky.com",
    date: "2025-08-01",
  },
  {
    id: "3",
    title: "Employment Agreement",
    type: "Employment",
    summary:
      "Defines terms of employment including compensation, benefits, and termination clauses.",
    uploadedBy: "hr@innovatech.com",
    date: "2025-07-20",
  },
];

export const mockSummaries = {
  1: {
    overview:
      "This NDA protects confidential information shared between parties during business discussions.",
    keyClauses: [
      "Definition of Confidential Information",
      "Obligations of Receiving Party",
      "Term and Termination",
      "Remedies for Breach",
    ],
    keyTakeaways: [
      "Prevents unauthorized disclosure.",
      "Defines scope of confidential data clearly.",
    ],
    suggestions: [
      "Add specific clause for digital data protection.",
      "Consider including arbitration process for breaches.",
    ],
  },
  2: {
    overview:
      "The Service Agreement defines deliverables, payment terms, and liabilities between the service provider and client.",
    keyClauses: [
      "Scope of Work",
      "Service Fees and Payments",
      "Liability and Indemnification",
      "Termination and Dispute Resolution",
    ],
    keyTakeaways: [
      "Clarifies expectations on both sides.",
      "Ensures payment timelines are enforceable.",
    ],
    suggestions: ["Add SLA section to define service uptime expectations."],
  },
  3: {
    overview:
      "The Employment Agreement outlines the relationship between employer and employee, detailing compensation and non-compete obligations.",
    keyClauses: [
      "Employment Term",
      "Compensation",
      "Confidentiality and Non-Compete",
      "Termination",
    ],
    keyTakeaways: [
      "Defines employee rights and employer obligations.",
      "Protects employer&apos;s intellectual property and data.",
    ],
    suggestions: ["Include IP ownership clause for employee-created works."],
  },
};
