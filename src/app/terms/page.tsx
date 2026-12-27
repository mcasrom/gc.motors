import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Terms & Conditions | GCMotors Workshop",
  description: "Terms and conditions for using the GCMotors Workshop website and booking inspections, repairs and rentals.",
  alternates: { canonical: "https://gcmotors-workshop.com/terms" },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] font-body text-[var(--color-foreground)] flex flex-col">
      <div className="max-w-3xl mx-auto px-4 py-20 space-y-6 flex-1">
        <h1 className="text-3xl font-bold">Terms &amp; Conditions</h1>
        <p className="text-sm text-slate-500">Last updated: 27 December 2026</p>

        <p>
          These terms apply to your use of the GCMotors Workshop website and to bookings, inspections,
          diagnostics, repairs, used vehicles and rentals arranged with us in Gold Coast, Queensland,
          Australia. By using the website or requesting a booking you agree to these terms.
        </p>

        <h2 className="text-xl font-bold pt-2">1. Bookings and requests</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>A website or online booking is a <b>request</b>, not a confirmed contract until we contact you and agree the date, price, scope and availability.</li>
          <li>You must provide accurate contact and vehicle details and keep us informed of changes.</li>
          <li>We may decline or reschedule a request where information is incomplete, a slot is unavailable or the work is outside our scope.</li>
        </ul>

        <h2 className="text-xl font-bold pt-2">2. Inspections, repairs and estimates</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>An inspection or diagnostic report describes the condition we can reasonably observe at the time; it does not guarantee that every hidden or future fault has been identified.</li>
          <li>Any additional work is carried out only with your prior approval.</li>
          <li>Estimates are indicative. The final invoice reflects the work, parts and labour agreed with you.</li>
          <li>Prices are in Australian dollars (AUD) and include GST where applicable. Parts availability and manufacturer warranties are subject to their own terms.</li>
          <li>We use reasonable care and skill. Nothing in these terms excludes or limits rights or consumer guarantees that cannot be excluded under the Australian Consumer Law.</li>
        </ul>

        <h2 className="text-xl font-bold pt-2">3. Rentals</h2>
        <p>
          Vehicle rentals are also subject to our <a className="underline" href="/rental-terms">Rental Terms</a>.
          You must hold a valid driver licence (or International Driving Permit where required), meet the minimum
          age of 21, pay the applicable bond and comply with the rental conditions confirmed in writing before
          hire.
        </p>

        <h2 className="text-xl font-bold pt-2">4. Cancellations and delays</h2>
        <p>
          If you need to cancel or change a booking, contact us as soon as possible. Any cancellation, deposit,
          no-show or late-return terms applicable to your booking will be confirmed in writing before work or
          hire begins. We may reschedule bookings due to weather, parts, safety or other circumstances beyond
          our reasonable control.
        </p>

        <h2 className="text-xl font-bold pt-2">5. Liability</h2>
        <p>
          To the extent permitted by law, we are not liable for indirect or consequential loss, loss of profit,
          or loss arising from pre-existing, hidden or unrelated vehicle faults. You are responsible for
          consequences of inaccurate information you provide and for complying with traffic, toll and parking
          laws. Our liability is not excluded or limited where the law (including the Australian Consumer Law)
          does not allow it.
        </p>

        <h2 className="text-xl font-bold pt-2">6. Website use and content</h2>
        <p>
          The website is provided for general information. We aim to keep listings, prices and availability
          accurate but they may change. Third-party links (including WhatsApp, OpenStreetMap and social media)
          are subject to their own terms. You may not misuse the website, attempt unauthorised access or use it
          for unlawful or abusive purposes.
        </p>

        <h2 className="text-xl font-bold pt-2">7. Governing law and contact</h2>
        <p>
          These terms are governed by the laws of Queensland, Australia, and the courts of Queensland have
          jurisdiction, subject to any mandatory consumer protections in your place of residence. Questions:
          {" "}<a className="underline" href="mailto:info@gcmotors-workshop.com">info@gcmotors-workshop.com</a> ·{" "}
          <a className="underline" href="tel:+61481268633">+61 481 268 633</a>.
        </p>
        <p className="text-sm text-slate-500">
          This page is a general summary and does not limit rights you have under applicable law. Specific
          written booking confirmations, quotes or rental documents may contain additional terms.
        </p>

        <p><a className="underline text-sm" href="/">← Back to home</a> · <a className="underline text-sm" href="/privacy">Privacy Policy</a></p>
      </div>
      <SiteFooter />
    </div>
  );
}
