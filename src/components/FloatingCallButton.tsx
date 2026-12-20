import { Phone } from "lucide-react";
import { BRAZMAID_INFO } from "../data/brazmaidData";

export default function FloatingCallButton() {
  return (
    <a
      href={BRAZMAID_INFO.phoneHref}
      aria-label={`Call BrazMaid at ${BRAZMAID_INFO.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-champagne shadow-luxury transition hover:scale-105 lg:hidden"
    >
      <Phone className="h-5 w-5" />
    </a>
  );
}