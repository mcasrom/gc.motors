export default function SiteFooter() {
  return (
    <footer className="mt-auto py-8 px-4 bg-slate-900 text-slate-400 text-sm text-center">
      <p>Unit 3G, 31 Rudman Parade, Gold Coast QLD, Australia</p>
      <p className="mt-2">
        📞 <a href="tel:+61481268633" className="hover:underline">+61 481 268 633</a> · ✉️{" "}
        <a href="mailto:info@gcmotors-workshop.com" className="hover:underline">info@gcmotors-workshop.com</a>
      </p>
      <p className="mt-2 text-xs">&copy; 2026 GCMotors Workshop | Gold Coast</p>
      <nav aria-label="Legal" className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs">
        <a href="/privacy" className="hover:underline">Privacy Policy</a>
        <span aria-hidden="true">·</span>
        <a href="/terms" className="hover:underline">Terms &amp; Conditions</a>
        <span aria-hidden="true">·</span>
        <a href="/rental-terms" className="hover:underline">Rental Terms</a>
      </nav>
      {process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL && (
        <p className="mt-2 text-xs">
          <a href={process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL} target="_blank" rel="noopener" className="hover:underline">Leave a Google review</a>
        </p>
      )}
    </footer>
  );
}
