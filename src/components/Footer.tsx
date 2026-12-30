import { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onNavigateAdmin: () => void;
}

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=7040+Seminole+Pratt+Whitney+Rd+Suite+25-157+Loxahatchee+FL+33470';
const STREET_ADDRESS = '7040 Seminole Pratt Whitney Rd, Suite 25-157';
const CITY_ZIP = 'Loxahatchee, FL 33470';
const FAX_NUMBER = '(561) 784-1617';
const SERVICE_BASE_TAG = 'Loxahatchee, Palm Beach County & Statewide Florida';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onNavigateAdmin,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const heroCopy = cms.sections.hero;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const mapLocationQuery = `${STREET_ADDRESS}, ${CITY_ZIP}`;

  return (
    <footer className="wood-grain-band text-[#E4E4E7] border-t-4 border-[#F00606]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#A1A1AA]/20">
          {/* Business Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              {biz.logoUrl && !logoFailed ? (
                <>
                  <span className="rounded-xl overflow-hidden bg-white px-2.5 py-1 ring-2 ring-[#F00606]/85 shadow-md shrink-0 inline-flex items-center justify-center">
                    <img
                      src={resolveAssetUrl(biz.logoUrl)}
                      alt={biz.businessName}
                      referrerPolicy="no-referrer"
                      onError={() => setLogoFailed(true)}
                      className="h-12 w-auto max-w-[128px] object-contain"
                    />
                  </span>
                  <span className="font-display font-bold text-xl text-white leading-tight uppercase">
                    {biz.businessName}
                  </span>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <BrandMark size="lg" variant="dark" />
                  <span className="font-display font-bold text-lg sm:text-xl text-white leading-tight uppercase">
                    {biz.businessName}
                  </span>
                </div>
              )}
            </div>
            <p className="text-sm text-[#D4D4D8] leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
            <p className="text-xs font-semibold text-[#FCA5A5]">
              {heroCopy.licensedLabel[language]} · {heroCopy.spanishBadge[language]}
            </p>
          </div>

          {/* Contact & Office */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#F00606] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#F00606] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-white font-medium">{STREET_ADDRESS}</p>
                  <p className="text-[#D4D4D8]">{CITY_ZIP}</p>
                  <p className="text-xs font-mono text-[#A1A1AA] mt-0.5">
                    {SERVICE_BASE_TAG}
                  </p>
                </div>
              </li>
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2.5 text-white hover:text-[#FCA5A5] font-mono tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F00606] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-2.5 text-[#D4D4D8] font-mono tabular-nums">
                <Printer className="w-4 h-4 text-[#F00606] shrink-0" aria-hidden="true" />
                <span>Fax: {FAX_NUMBER}</span>
              </li>
              {biz.email && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[#FCA5A5] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#F00606] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#FCA5A5] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#F00606] shrink-0" aria-hidden="true" />
                  <span>Google Maps Directions</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <ShieldCheck
                  className="w-4 h-4 text-[#E4E4E7] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs text-[#E4E4E7]">
                  Est. 2000 · SBE Certified · Licensed &amp; Insured · Mon–Fri
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Service Areas */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-[#F00606] uppercase">
                {t.footer.hoursTitle}
              </h3>
              <div className="flex items-start gap-2 text-xs font-mono text-white">
                <Clock className="w-3.5 h-3.5 text-[#F00606] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{biz.operatingHours[language]}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-wide text-[#F00606] uppercase">
                {t.footer.serviceAreaTitle}
              </h3>
              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                {biz.serviceArea}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#F00606] uppercase">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#estimator" className="hover:text-[#FCA5A5] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#FCA5A5] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FCA5A5] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#FCA5A5] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#FCA5A5] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FCA5A5] transition-colors">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Location Map & Directions Bar */}
        <div className="py-8 border-b border-[#A1A1AA]/20">
          <div className="rounded-xl overflow-hidden border border-[#A1A1AA]/25 bg-[var(--cv-dark-card)]">
            <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#A1A1AA]/15">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#F00606] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {language === 'es'
                      ? `Oficina Principal: ${mapLocationQuery}`
                      : `Headquarters: ${mapLocationQuery}`}
                  </p>
                  <p className="text-xs text-[#A1A1AA]">
                    {SERVICE_BASE_TAG}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-3.5 py-2 text-xs font-bold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>

            <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#181818] via-[#242424] to-[#313131]">
              <div className="space-y-1 max-w-2xl">
                <p className="text-sm font-medium text-[#F4F4F5]">
                  {language === 'es'
                    ? 'Empresa familiar certificada SBE en Loxahatchee y toda Florida: desmonte, triturado de madera, terracería, excavación, demolición, chapeo, limpieza de canales y acarreo lowboy.'
                    : 'Family-owned & SBE Certified serving Loxahatchee & Statewide Florida for land clearing, wood grinding, dirt work, excavation, demolition, brush mowing, canal cleanup & lowboy hauling.'}
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  {language === 'es'
                    ? 'Agenda una visita gratis en el calendario o llama al (561) 784-8525 (Lun–Vie, 9 AM – 5 PM).'
                    : 'Schedule your free walkthrough on the calendar or call (561) 784-8525 (Mon–Fri, 9 AM – 5 PM).'}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {biz.serviceCities.slice(0, 6).map((city) => (
                  <span
                    key={city}
                    className="rounded bg-[#181818]/90 border border-[#A1A1AA]/30 px-2.5 py-1 text-xs font-medium text-[#F4F4F5]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D4D4D8]">
          <div className="flex flex-wrap items-center gap-3">
            <p>
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] border border-[#F00606]/35 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed by RafaelLora.net</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="text-[#FCA5A5] hover:text-white underline underline-offset-4 transition-colors cursor-pointer font-semibold"
            >
              {t.footer.ownerAgendaButton}
            </button>
            <button
              type="button"
              onClick={onOpenContractorTool}
              className="text-[#E4E4E7] hover:text-[#FCA5A5] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.contractorToolButton}
            </button>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAdmin();
              }}
              className="text-[#A1A1AA] hover:text-[#FCA5A5] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Admin CMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
