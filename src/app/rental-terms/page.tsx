import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Rental Terms | GCMotors Workshop",
  description: "Terms for renting a vehicle from GCMotors Workshop in Gold Coast.",
  alternates: { canonical: "https://gcmotors-workshop.com/rental-terms" },
};

export default function RentalTermsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] font-body text-[var(--color-foreground)] flex flex-col">
      <div className="max-w-3xl mx-auto px-4 py-20 space-y-6 flex-1">
        <h1 className="text-3xl font-bold">Rental Terms</h1>
        <p className="text-sm text-slate-500">Last updated: 27 December 2026</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Licence:</b> a valid driver licence, or an International Driving Permit (IDP) where required. Minimum age 21.</li>
          <li><b>Bond:</b> a refundable security deposit applies and is returned after the vehicle is checked in, subject to any agreed deductions for damage, fines, tolls or fuel.</li>
          <li><b>Kilometres, insurance and excess:</b> stated on your booking confirmation before you pay.</li>
          <li><b>Fuel and condition:</b> hand-over and return are recorded with photos, odometer and fuel level.</li>
          <li><b>Fines and tolls:</b> incurred during the rental are the driver&apos;s responsibility.</li>
          <li><b>Use of the vehicle:</b> only authorised drivers may drive; no unlawful use, racing, off-road use, sub-letting or carrying prohibited items.</li>
          <li><b>Return:</b> return the vehicle on the agreed date, time and location and in the same condition, subject to ordinary wear and tear.</li>
          <li><b>Consumer rights:</b> nothing in these terms excludes rights or guarantees that cannot be excluded under the Australian Consumer Law or other applicable law.</li>
        </ul>
        <p>Exact rates, bond, coverage, cancellation terms and return conditions are confirmed in writing when your booking is agreed.</p>
        <p>These rental terms are governed by the laws of Queensland, Australia, subject to mandatory consumer protections in your place of residence.</p>
        <p><a className="underline text-sm" href="/">← Back to home</a> · <a className="underline text-sm" href="/terms">Terms &amp; Conditions</a> · <a className="underline text-sm" href="/privacy">Privacy Policy</a></p>
      </div>
      <SiteFooter />
    </div>
  );
}
