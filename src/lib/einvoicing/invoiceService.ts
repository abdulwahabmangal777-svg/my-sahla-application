import type { EInvoicingAdapter, Invoice, InvoiceLine, InvoiceTotals, Party, SubmissionResult } from './types';
import { ZatcaAdapter } from './zatca';

/**
 * Invoice Service — pure business rules.
 * Knows NOTHING about ZATCA. It only talks to an EInvoicingAdapter port.
 */
export class InvoiceService {
  constructor(private readonly adapter: EInvoicingAdapter = new ZatcaAdapter()) {}

  get provider() { return { name: this.adapter.name, version: this.adapter.version }; }

  totals(lines: InvoiceLine[]): InvoiceTotals {
    const taxableAmount = lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
    const vatAmount = lines.reduce((s, l) => s + l.qty * l.unitPrice * (l.vatRate / 100), 0);
    return {
      taxableAmount: round(taxableAmount),
      vatAmount: round(vatAmount),
      total: round(taxableAmount + vatAmount),
    };
  }

  /**
   * Build an invoice document.
   *
   * `uuid` and `issuedAt` may be supplied by the caller so the document stays
   * referentially stable across React renders. When omitted they are generated,
   * which is what a server-side caller wants.
   */
  draft(params: {
    counter: number;
    seller: Party;
    buyer: Party;
    lines: InvoiceLine[];
    type: Invoice['type'];
    previousHash?: string;
    uuid?: string;
    issuedAt?: string;
  }): Invoice {
    return {
      id: `INV-${String(params.counter).padStart(5, '0')}`,
      uuid: params.uuid ?? newUuid(),
      type: params.type,
      kind: 'invoice',
      issuedAt: params.issuedAt ?? nowStamp(),
      seller: params.seller,
      buyer: params.buyer,
      lines: params.lines,
      previousHash: params.previousHash ?? 'NWZlY2ViNjZmZmM4NmYzOGQ5NTI3ODZjNmQ2OTZjNzk=',
      counter: params.counter,
    };
  }

  preview(invoice: Invoice) {
    const t = this.totals(invoice.lines);
    return {
      totals: t,
      xml: this.adapter.render(invoice, t),
      qr: this.adapter.buildQr(invoice, t),
      check: this.adapter.validate(invoice),
    };
  }

  issue(invoice: Invoice): Promise<SubmissionResult> {
    return this.adapter.submit(invoice, this.totals(invoice.lines));
  }
}

function round(n: number) { return Math.round(n * 100) / 100; }

export function newUuid(): string {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

/** ISO-8601 without milliseconds, as required by the invoice document. */
export function nowStamp(): string {
  return new Date().toISOString().replace(/\.\d+Z$/, 'Z');
}

export const invoiceService = new InvoiceService();
