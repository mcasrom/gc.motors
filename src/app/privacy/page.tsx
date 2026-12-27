import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy | GCMotors Workshop",
  description: "How GCMotors Workshop collects, uses and protects personal information submitted through the website and booking form.",
  alternates: { canonical: "https://gcmotors-workshop.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] font-body text-[var(--color-foreground)] flex flex-col">
      <div className="max-w-3xl mx-auto px-4 py-20 space-y-6 flex-1">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-slate-500">Last updated: 27 December 2026</p>

        <p>
          GCMotors Workshop (&quot;we&quot;, &quot;us&quot;) operates this website and provides vehicle inspections,
          diagnostics, repairs and rentals in Gold Coast, Queensland, Australia. This policy explains what personal
          information we collect, why we collect it, how we use and protect it, and the choices you have.
        </p>

        <h2 className="text-xl font-bold pt-2">1. Who we are</h2>
        <p>
          GCMotors Workshop, Unit 3G, 31 Rudman Parade, Gold Coast QLD, Australia. For privacy questions or requests,
          email <a className="underline" href="mailto:info@gcmotors-workshop.com">info@gcmotors-workshop.com</a> or
          call <a className="underline" href="tel:+61481268633">+61 481 268 633</a>.
        </p>

        <h2 className="text-xl font-bold pt-2">2. Information we collect</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Booking and enquiry details:</b> name, phone number, email address, vehicle make/model/year/registration if provided, service or rental requested, preferred date/time, notes you enter, and your consent confirmation.</li>
          <li><b>Communications:</b> information you send us by email, WhatsApp, phone or in person to manage a booking, quote or request.</li>
          <li><b>Website technical data:</b> when you visit the site, our server and security providers may process your IP address, browser/device details (User-Agent), requested page, date/time and referring page in access and security logs.</li>
          <li><b>First-party conversion events:</b> the site records first-party interaction events (for example a click on WhatsApp or a booking submission), stored per event with limited context such as the event type, section of the page, need or service selected, referrer and a truncated browser/device string. These events are not linked to your name or email and we do not use them to identify you.</li>
        </ul>
        <p>
          We do not ask for payment card details through this website. Please do not send sensitive information
          (such as passwords, bank details or health information) in a booking note or email.
        </p>

        <h2 className="text-xl font-bold pt-2">3. How we use information</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>To respond to your enquiry and manage, confirm, deliver and follow up your booking, inspection, repair or rental.</li>
          <li>To prepare quotes and invoices and to communicate with you about the work or vehicle.</li>
          <li>To operate, secure and improve the website, prevent spam or abuse and understand which pages and services are useful.</li>
          <li>To meet legal, tax, accounting, insurance or safety obligations and to establish, exercise or defend legal claims.</li>
        </ul>

        <h2 className="text-xl font-bold pt-2">4. Legal bases</h2>
        <p>
          Depending on your location, we rely on: performance of a contract or steps before entering a contract
          (your booking/rental); your consent where required (for example the privacy consent checkbox or
          marketing communications); our legitimate interests in operating and securing the business; and
          compliance with legal obligations. Under the Australian Privacy Principles we collect personal
          information for the purposes above and take reasonable steps to protect it. If you are in the
          EU/UK, you also have the rights described below under applicable data protection law.
        </p>

        <h2 className="text-xl font-bold pt-2">5. Sharing and international transfers</h2>
        <p>
          We do not sell or rent personal information. We share it only with service providers that help us
          operate the website and business, under appropriate confidentiality and data-protection arrangements:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Email delivery (Resend)</b> — sends booking notifications and replies to the email address you provide.</li>
          <li><b>Hosting and server infrastructure</b> — stores the website and booking data on our server.</li>
          <li><b>Cloudflare</b> — DNS, CDN and website security for the domain.</li>
          <li><b>Map provider (OpenStreetMap)</b> — map tiles on the service-area map may load directly from OpenStreetMap servers.</li>
          <li>Professional advisers, insurers, authorities or courts where required by law or necessary to protect rights and safety.</li>
        </ul>
        <p>
          Some providers may process information outside Australia (for example in the European Union, the
          United States or other locations where their infrastructure operates). Where required, we take
          reasonable steps to ensure appropriate safeguards are in place.
        </p>

        <h2 className="text-xl font-bold pt-2">6. Retention and security</h2>
        <p>
          We keep booking and contact information only for as long as needed to manage your booking, maintain
          business records and meet legal obligations, and then delete or anonymise it. Server access logs and
          first-party event records are kept only for operational, security and reporting purposes and are
          rotated or deleted when no longer needed. We use access controls, HTTPS and reasonable technical and
          organisational measures to protect information; no internet transmission is completely secure.
        </p>

        <h2 className="text-xl font-bold pt-2">7. Cookies and tracking</h2>
        <p>
          We do not use advertising cookies, third-party analytics or cross-site tracking on this website. Our
          first-party event endpoint records interaction events (event type, section, need or service, referrer
          and truncated browser/device string) without cookies; it does not receive your name, email or booking
          notes. Our CDN/security provider may process technical data or set strictly necessary security cookies as part of protecting
          the site. Map tiles are loaded from OpenStreetMap when the service-area map is used.
        </p>

        <h2 className="text-xl font-bold pt-2">8. Your rights and complaints</h2>
        <p>
          You may ask us to access, correct, update or delete your personal information, withdraw consent,
          object to or restrict certain processing, or ask for a copy of information you provided. Contact
          {" "}<a className="underline" href="mailto:info@gcmotors-workshop.com">info@gcmotors-workshop.com</a> and
          we will respond within a reasonable time (normally within 30 days). We may need to verify your identity.
        </p>
        <p>
          If you are in Australia and are not satisfied with our response, you may contact the Office of the
          Australian Information Commissioner (OAIC) at <a className="underline" href="https://www.oaic.gov.au" target="_blank" rel="noopener">oaic.gov.au</a>.
          If you are in the EU/UK, you may also complain to your local data protection authority.
        </p>

        <h2 className="text-xl font-bold pt-2">9. Changes</h2>
        <p>
          We may update this policy to reflect changes in our services or legal requirements. The updated
          version will be posted on this page with a new &quot;Last updated&quot; date.
        </p>

        <p className="text-sm text-slate-500">
          This policy is a general description of our practices and does not limit rights you have under
          applicable law. For a request about a specific booking or legal matter, contact us directly.
        </p>

        <p><a className="underline text-sm" href="/">← Back to home</a> · <a className="underline text-sm" href="/terms">Terms &amp; Conditions</a></p>
      </div>
      <SiteFooter />
    </div>
  );
}
