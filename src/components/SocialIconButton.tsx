import Image from "next/image";
import { PhoneDropdown } from "@/components/sections/contact/PhoneDropdown";
import type { SocialMedia } from "@/lib/socialMedia";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const sizeMap = {
  sm: {
    button: "inline-flex size-9 items-center justify-center rounded-xl border border-border bg-card/50 hover:bg-muted transition-colors",
    icon: 16,
  },
  md: {
    button: "inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card hover:bg-muted transition-colors shadow-sm",
    icon: 18,
  },
};

interface SocialIconButtonProps {
  social: SocialMedia;
  size?: "sm" | "md";
}

export function SocialIconButton({ social, size = "md" }: SocialIconButtonProps) {
  const s = sizeMap[size];
  const invertClass = social.isBlack ? "dark:invert" : "";

  if (social.type === "phone") {
    return <PhoneDropdown size={size} />;
  }

  const isEmail = social.type === "email";
  const label = isEmail ? "Send an email" : social.name;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={social.url}
          target={isEmail ? undefined : "_blank"}
          rel={isEmail ? undefined : "noopener noreferrer"}
          aria-label={label}
          className={s.button}
        >
          <Image
            src={social.icon}
            alt=""
            width={s.icon}
            height={s.icon}
            className={invertClass}
          />
        </a>
      </TooltipTrigger>
      <TooltipContent sideOffset={6}>{label}</TooltipContent>
    </Tooltip>
  );
}
