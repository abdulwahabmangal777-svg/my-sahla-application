import type {
  EInvoicingAdapter, Invoice, InvoiceTotals, SubmissionResult,
} from './types';

/* ------------------------------------------------------------------ *
 * ZATCA Integration — the ONLY place that knows ZATCA specifics.
 * Replaceable without touching Invoice Service or any UI module.
 * ------------------------------------------------------------------ */

const enc = new TextEncoder();

function toBase64(bytes: Uint8Array): string {
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

/** ZATCA TLV (Tag-Length-Value) encoding for the Phase-1 QR payload. */
function tlv(tag: number, value: string): Uint8Array {
  const v = enc.encode(value);
  const out = new Uint8Array(2 + v.length);
  out[0] = tag;
  out[1] = v.length;
  out.set(v, 2);
  return out;
}

function concat(chunks: Uint8Array[]): Uint8Array {
  const len = chunks.reduce((s, c) => s + c.length, 0);
  const out = new Uint8Array(len);
  let o = 0;
  chunks.forEach((c) => { out.set(c, o); o += c.length; });
  return out;
}

async function sha256Base64(input: string): Promise<string> {
  if (globalThis.crypto?.subtle) {
    const buf = await globalThis.crypto.subtle.digest('SHA-256', enc.encode(input));
    return toBase64(new Uint8Array(buf));
  }
  // deterministic fallback (non-cryptographic) for environments without SubtleCrypto
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) { h ^= input.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return toBase64(enc.encode(`fnv1a-${h.toString(16)}`));
}

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c] as string));
const n2 = (n: number) => n.toFixed(2);

export class ZatcaAdapter implements EInvoicingAdapter {
  readonly name = 'ZATCA (Fatoora) Integration';
  readonly version = 'UBL 2.1 · KSA Data Dictionary v2.0';

  /** UBL 2.1 KSA-profile XML. */
  render(inv: Invoice, t: InvoiceTotals): string {
    const lines = inv.lines.map((l) => {
      const net = l.qty * l.unitPrice;
      const vat = net * (l.vatRate / 100);
      return `    <cac:InvoiceLine>
      <cbc:ID>${l.id}</cbc:ID>
      <cbc:InvoicedQuantity unitCode="PCE">${l.qty}</cbc:InvoicedQuantity>
      <cbc:LineExtensionAmount currencyID="SAR">${n2(net)}</cbc:LineExtensionAmount>
      <cac:TaxTotal>
        <cbc:TaxAmount currencyID="SAR">${n2(vat)}</cbc:TaxAmount>
        <cbc:RoundingAmount currencyID="SAR">${n2(net + vat)}</cbc:RoundingAmount>
      </cac:TaxTotal>
      <cac:Item>
        <cbc:Name>${esc(l.name)}</cbc:Name>
        <cac:ClassifiedTaxCategory>
          <cbc:ID>S</cbc:ID>
          <cbc:Percent>${n2(l.vatRate)}</cbc:Percent>
          <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
        </cac:ClassifiedTaxCategory>
      </cac:Item>
      <cac:Price><cbc:PriceAmount currencyID="SAR">${n2(l.unitPrice)}</cbc:PriceAmount></cac:Price>
    </cac:InvoiceLine>`;
    }).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:ProfileID>reporting:1.0</cbc:ProfileID>
  <cbc:ID>${esc(inv.id)}</cbc:ID>
  <cbc:UUID>${inv.uuid}</cbc:UUID>
  <cbc:IssueDate>${inv.issuedAt.slice(0, 10)}</cbc:IssueDate>
  <cbc:IssueTime>${inv.issuedAt.slice(11, 19)}</cbc:IssueTime>
  <cbc:InvoiceTypeCode name="${inv.type === 'simplified' ? '0200000' : '0100000'}">${inv.kind === 'credit' ? '381' : inv.kind === 'debit' ? '383' : '388'}</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>SAR</cbc:DocumentCurrencyCode>
  <cac:AdditionalDocumentReference>
    <cbc:ID>ICV</cbc:ID>
    <cbc:UUID>${inv.counter}</cbc:UUID>
  </cac:AdditionalDocumentReference>
  <cac:AdditionalDocumentReference>
    <cbc:ID>PIH</cbc:ID>
    <cac:Attachment><cbc:EmbeddedDocumentBinaryObject mimeCode="text/plain">${inv.previousHash}</cbc:EmbeddedDocumentBinaryObject></cac:Attachment>
  </cac:AdditionalDocumentReference>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyIdentification><cbc:ID schemeID="CRN">${esc(inv.seller.crNumber ?? '')}</cbc:ID></cac:PartyIdentification>
      <cac:PostalAddress>
        <cbc:StreetName>${esc(inv.seller.street ?? '')}</cbc:StreetName>
        <cbc:CityName>${esc(inv.seller.city ?? '')}</cbc:CityName>
        <cbc:CitySubdivisionName>${esc(inv.seller.district ?? '')}</cbc:CitySubdivisionName>
        <cac:Country><cbc:IdentificationCode>SA</cbc:IdentificationCode></cac:Country>
      </cac:PostalAddress>
      <cac:PartyTaxScheme>
        <cbc:CompanyID>${esc(inv.seller.vatNumber ?? '')}</cbc:CompanyID>
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity><cbc:RegistrationName>${esc(inv.seller.name)}</cbc:RegistrationName></cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyLegalEntity><cbc:RegistrationName>${esc(inv.buyer.name)}</cbc:RegistrationName></cac:PartyLegalEntity>
      ${inv.buyer.vatNumber ? `<cac:PartyTaxScheme><cbc:CompanyID>${esc(inv.buyer.vatNumber)}</cbc:CompanyID><cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme></cac:PartyTaxScheme>` : '<!-- B2C: buyer VAT not required -->'}
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="SAR">${n2(t.vatAmount)}</cbc:TaxAmount>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="SAR">${n2(t.taxableAmount)}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="SAR">${n2(t.taxableAmount)}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="SAR">${n2(t.total)}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="SAR">${n2(t.total)}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
${lines}
</Invoice>`;
  }

  /** Tags 1-5 of the ZATCA QR specification, TLV-encoded then Base64. */
  buildQr(inv: Invoice, t: InvoiceTotals): string {
    return toBase64(concat([
      tlv(1, inv.seller.name),
      tlv(2, inv.seller.vatNumber ?? ''),
      tlv(3, inv.issuedAt),
      tlv(4, n2(t.total)),
      tlv(5, n2(t.vatAmount)),
    ]));
  }

  hash(inv: Invoice, t: InvoiceTotals): Promise<string> {
    return sha256Base64(this.render(inv, t));
  }

  validate(inv: Invoice) {
    const errors: string[] = [];
    const warnings: string[] = [];
    if (!/^\d{15}$/.test(inv.seller.vatNumber ?? '')) errors.push('الرقم الضريبي للبائع يجب أن يكون ١٥ رقماً.');
    if (!inv.seller.name.trim()) errors.push('اسم البائع مطلوب.');
    if (!inv.lines.length) errors.push('يجب إضافة بند واحد على الأقل.');
    if (inv.type === 'standard' && !inv.buyer.vatNumber) errors.push('الفاتورة الضريبية (B2B) تتطلب الرقم الضريبي للمشتري.');
    if (!inv.seller.district) warnings.push('يُفضّل تعبئة الحي في العنوان الوطني.');
    if (inv.lines.some((l) => l.vatRate !== 15)) warnings.push('يوجد بند بنسبة ضريبة غير ٪١٥ — تأكد من الإعفاء.');
    return { errors, warnings };
  }

  async submit(inv: Invoice, t: InvoiceTotals): Promise<SubmissionResult> {
    const { errors, warnings } = this.validate(inv);
    const xml = this.render(inv, t);
    const invoiceHash = await this.hash(inv, t);
    const channel: 'reporting' | 'clearance' = inv.type === 'simplified' ? 'reporting' : 'clearance';

    // Simulated network round-trip to the Fatoora platform.
    await new Promise((r) => setTimeout(r, 900));

    return {
      status: errors.length ? 'rejected' : channel === 'clearance' ? 'cleared' : 'reported',
      channel,
      uuid: inv.uuid,
      invoiceHash,
      qrBase64: this.buildQr(inv, t),
      xml,
      warnings,
      errors,
      timestamp: new Date().toISOString(),
    };
  }
}
