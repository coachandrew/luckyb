import { useEffect, useState, type FormEvent } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Mail, MapPin, Phone, Printer } from 'lucide-react';
import type { UILabels } from '../data/translations';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { pickLocalized, type Language, type SiteSection } from '../types';

interface ContactSectionProps {
  lang: Language;
  labels: UILabels;
  contactSection: SiteSection;
  prefilledSku: string;
}

export function ContactSection({
  lang,
  labels,
  contactSection,
  prefilledSku,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [productSku, setProductSku] = useState(prefilledSku);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (prefilledSku) {
      setProductSku(prefilledSku);
    }
  }, [prefilledSku]);

  const title = pickLocalized(contactSection.title, lang);
  const subtitle = pickLocalized(contactSection.subtitle, lang);
  const body = pickLocalized(contactSection.body, lang);

  const address =
    lang === 'zh-HK'
      ? contactSection.meta?.addressZhHK || contactSection.meta?.addressEn || ''
      : lang === 'zh-CN'
        ? contactSection.meta?.addressZhCN || contactSection.meta?.addressEn || ''
        : contactSection.meta?.addressEn || '';

  const phoneNum = contactSection.meta?.phone || '+852 2758-4433, +852 2758-0191';
  const faxNum = contactSection.meta?.fax || '+852 2799-9033, +852 2799-9091';
  const emailAddr = contactSection.meta?.email || 'marketing@luckybell.com';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorText('');

    const cleanName = name.trim().slice(0, 120);
    const cleanEmail = email.trim().slice(0, 160);
    const cleanMessage = message.trim().slice(0, 2000);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setErrorText('Please complete your name, email, and project message.');
      return;
    }

    setSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
        language: lang,
        status: 'new',
        createdAt: serverTimestamp(),
      };
      if (company.trim()) payload.company = company.trim().slice(0, 160);
      if (phone.trim()) payload.phone = phone.trim().slice(0, 64);
      if (productSku.trim()) payload.productSku = productSku.trim().slice(0, 64);

      await addDoc(collection(db, 'inquiries'), payload);
      setSubmitted(true);
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setProductSku('');
      setMessage('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'inquiries');
      } catch (wrappedErr) {
        setErrorText(
          wrappedErr instanceof Error ? wrappedErr.message : 'Could not send inquiry.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-amber-700 mb-2">
              {labels.contact.kicker}
            </p>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight text-balance mb-3">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">
              {subtitle}
            </p>
            <p className="text-sm text-slate-500 leading-relaxed mb-8">{body}</p>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider">
                {labels.contact.officeHeading}
              </h3>

              <div className="flex items-start gap-3 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    {labels.contact.addressLabel}
                  </div>
                  <div className="text-slate-800">{address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    {labels.contact.telLabel}
                  </div>
                  <div className="text-slate-800 font-mono text-xs sm:text-sm tabular-nums">
                    {phoneNum}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-600">
                <Printer className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    {labels.contact.faxLabel}
                  </div>
                  <div className="text-slate-800 font-mono text-xs sm:text-sm tabular-nums">
                    {faxNum}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    {labels.contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${emailAddr}`}
                    className="text-amber-700 hover:underline font-medium"
                  >
                    {emailAddr}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* OEM Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="text-lg font-display font-bold text-slate-900 mb-6">
                {labels.contact.formHeading}
              </h3>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-display font-semibold text-slate-900">
                    {labels.contact.successTitle}
                  </h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    {labels.contact.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                  >
                    {labels.contact.sendAnotherBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {labels.contact.nameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {labels.contact.companyLabel}
                      </label>
                      <input
                        type="text"
                        maxLength={160}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {labels.contact.emailInputLabel} *
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        {labels.contact.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        maxLength={64}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {labels.contact.skuLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={64}
                      value={productSku}
                      onChange={(e) => setProductSku(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      {labels.contact.messageLabel} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                    />
                  </div>

                  {errorText && (
                    <div className="p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
                      {errorText}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 transition-colors min-h-[44px]"
                  >
                    {submitting ? labels.contact.submittingBtn : labels.contact.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
