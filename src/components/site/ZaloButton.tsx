import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/site";
import { track } from "@/lib/analytics";
import { MessageSquare, Phone } from "lucide-react";

type Props = {
  label?: string;
  size?: "default" | "sm" | "lg" | "xl";
  location: string;
  className?: string;
};

export function ZaloButton({ label = "Nhắn Zalo gửi bản vẽ", size = "default", location, className }: Props) {
  return (
    <Button asChild variant="default" size={size} className={className}>
      <a
        href={CONTACT.zalo}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_zalo", { location })}
      >
        <MessageSquare aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}

export function CallButton({
  size = "default",
  location,
  variant = "default",
}: {
  size?: "default" | "sm" | "lg" | "xl";
  location: string;
  variant?: "outline" | "outlineLight" | "secondary" | "default";
}) {
  return (
    <Button asChild variant={variant} size={size}>
      <a href={`tel:${CONTACT.hotlineRaw}`} onClick={() => track("click_call", { location })}>
        <Phone aria-hidden="true" />
        <span>Gọi Hotline CSKH</span>
        <span className="hidden font-semibold sm:inline">· {CONTACT.hotline}</span>
      </a>
    </Button>
  );
}
