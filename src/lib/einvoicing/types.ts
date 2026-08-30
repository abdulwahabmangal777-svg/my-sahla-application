/**
 * SAHLA — E-Invoicing domain contracts.
 *
 * Architecture (see /dashboard → الفوترة الإلكترونية):
 *
 *   SAHLA (UI / modules)
 *        ↓
 *   Invoice Service        — business rules, totals, VAT, numbering
 *        ↓
 *   E-Invoicing Adapter    — provider-agnostic port (this interface)
 *        ↓
 *   ZATCA Integration      — concrete adapter: XML (UBL 2.1), TLV QR, CSID, clearance/reporting
 *
 * No ZATCA-specific logic leaks above the adapter boundary. If the API
 * specification changes, ONLY the concrete adapter is updated.
 */

export type InvoiceType = 'standard' | 'simplified';
export type InvoiceKind = 'invoice' | 'credit' | 'debit';

export type Party = {
  name: string;
  vatNumber?: string;
  crNumber?: string;
  street?: string;
  district?: string;
  city?: string;
  country?: string;
};

export type InvoiceLine = {
  id: number;
  name: string;
  qty: number;
  unitPrice: number;
  vatRate: number;
};

export type Invoice = {
  id: string;
  uuid: string;
  type: InvoiceType;
  kind: InvoiceKind;
  issuedAt: string;
  seller: Party;
  buyer: Party;
  lines: InvoiceLine[];
  previousHash: string;
  counter: number;
};

export type InvoiceTotals = {
  taxableAmount: number;
  vatAmount: number;
  total: number;
};

export type SubmissionStatus = 'draft' | 'signed' | 'reported' | 'cleared' | 'rejected';

export type SubmissionResult = {
  status: SubmissionStatus;
  channel: 'reporting' | 'clearance';
  uuid: string;
  invoiceHash: string;
  qrBase64: string;
  xml: string;
  warnings: string[];
  errors: string[];
  timestamp: string;
};

/** The provider-agnostic port. Any e-invoicing provider implements this. */
export interface EInvoicingAdapter {
  readonly name: string;
  readonly version: string;
  /** Render the invoice into the provider's document format. */
  render(invoice: Invoice, totals: InvoiceTotals): string;
  /** Produce the scannable payload printed on the invoice. */
  buildQr(invoice: Invoice, totals: InvoiceTotals): string;
  /** Cryptographic chain hash used for tamper-evidence. */
  hash(invoice: Invoice, totals: InvoiceTotals): Promise<string>;
  /** Transmit — reporting for simplified, clearance for standard. */
  submit(invoice: Invoice, totals: InvoiceTotals): Promise<SubmissionResult>;
  /** Static self-check of the adapter configuration. */
  validate(invoice: Invoice): { errors: string[]; warnings: string[] };
}
