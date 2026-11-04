import { site } from "@/lib/site";

export function ContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-paper md:hidden">
      <a href={`tel:${site.phoneTel}`} className="flex-1 py-3 text-center text-sm">
        Call
      </a>
      <a href={site.whatsapp} className="flex-1 bg-ink py-3 text-center text-sm text-sand">
        WhatsApp
      </a>
    </div>
  );
}
