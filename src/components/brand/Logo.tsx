import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Official Fortune Techcorp logo (supplied by the client). Assets live in
 * /public/brand. The lockup carries its own black and yellow field, so it
 * reads the same on dark and light sections.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      width={169}
      height={143}
      aria-hidden="true"
      className={cn("h-8 w-auto shrink-0 object-contain", className)}
    />
  );
}

export function Logo({
  className,
  markOnly = false,
  priority = false,
}: {
  className?: string;
  markOnly?: boolean;
  priority?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      {markOnly ? (
        <>
          <LogoMark />
          <span className="sr-only">Fortune Techcorp</span>
        </>
      ) : (
        <Image
          src="/brand/logo-lockup.png"
          alt="Fortune Techcorp"
          width={446}
          height={147}
          priority={priority}
          className="h-7 w-auto rounded-[3px] sm:h-9"
        />
      )}
    </span>
  );
}
