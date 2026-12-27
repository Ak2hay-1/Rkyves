"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

/** Floating shortcut on every public page except Contact, which already shows WhatsApp. */
export default function WhatsAppButton() {
  if (usePathname() === "/contact") return null;

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-ink hover:bg-[#4be083] lg:border-2 lg:border-ink"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  );
}
