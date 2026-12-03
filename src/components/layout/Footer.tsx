import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { TransitionLink } from "@/components/providers/TransitionProvider";
import { SHOW_PLACEHOLDERS } from "@/lib/config";
import { company, contact, footerGroups, fortuneGroup, nav, social } from "@/data/site";
import { services } from "@/data/services";
import { ventures } from "@/data/ventures";
import { liveUrl, liveValue } from "@/data";
import { CurrentYear } from "./CurrentYear";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="label font-sans text-fg-2">{title}</h2>
      <ul className="flex flex-col gap-2.5 text-nav">{children}</ul>
    </div>
  );
}

const linkClass =
  "inline-block py-0.5 text-fg transition-colors duration-[var(--dur-hover)] hover:text-accent";

/** Editorial, minimal footer. Only verified contact/social data renders as real links. */
export function Footer() {
  const email = liveValue(contact.email);
  const phone = liveValue(contact.phone);
  const address = liveValue(contact.address);
  const groupUrl = liveUrl(fortuneGroup.website);
  const liveSocial = social.filter((s) => s.url && (s.status === "verified" || (s.status === "placeholder" && SHOW_PLACEHOLDERS)));

  return (
    <footer data-section data-theme="dark" className="relative overflow-hidden border-t border-line">
      <div className="container-site pb-8 pt-16 sm:pt-20 md:pt-28">
        <div className="grid-12 gap-y-10 sm:gap-y-14">
          <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-4">
            <Logo />
            <p className="max-w-[34ch] text-fg-2">{company.statement}</p>
            {groupUrl ? (
              <a href={groupUrl} target="_blank" rel="noopener noreferrer" className="text-nav underline underline-offset-4 hover:text-accent">
                Part of {company.group}
              </a>
            ) : (
              <p className="text-nav text-fg-2">Part of {company.group}</p>
            )}
          </div>

          <div className="col-span-4 sm:col-span-2 md:col-span-2 lg:col-span-2 lg:col-start-6">
            <Column title="Navigate">
              {nav.map((n) => (
                <li key={n.href}>
                  <TransitionLink href={n.href} className={linkClass}>
                    {n.label}
                  </TransitionLink>
                </li>
              ))}
              {footerGroups.company
                .filter((c) => !nav.some((n) => n.href === c.href))
                .map((c) => (
                  <li key={c.href}>
                    <TransitionLink href={c.href} className={linkClass}>
                      {c.label}
                    </TransitionLink>
                  </li>
                ))}
            </Column>
          </div>

          <div className="col-span-4 sm:col-span-2 md:col-span-3 lg:col-span-2">
            <Column title="Services">
              {services.map((s) => (
                <li key={s.slug}>
                  <TransitionLink href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </TransitionLink>
                </li>
              ))}
            </Column>
          </div>

          <div className="col-span-4 sm:col-span-2 md:col-span-2 lg:col-span-1">
            <Column title="Ventures">
              {ventures
                .filter((v) => v.kind === "venture")
                .map((v) => (
                  <li key={v.slug}>
                    <TransitionLink href={`/ventures/${v.slug}`} className={linkClass}>
                      {v.name}
                    </TransitionLink>
                  </li>
                ))}
            </Column>
          </div>

          <div className="col-span-4 sm:col-span-2 md:col-span-3 lg:col-span-2">
            <Column title="Contact">
              <li>
                {email ? (
                  <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                    {email}
                  </a>
                ) : (
                  SHOW_PLACEHOLDERS && <PlaceholderTag status="placeholder">Email</PlaceholderTag>
                )}
              </li>
              <li>
                {phone ? (
                  <a href={`tel:${phone}`} className={linkClass}>
                    {phone}
                  </a>
                ) : (
                  SHOW_PLACEHOLDERS && <PlaceholderTag status="placeholder">Phone</PlaceholderTag>
                )}
              </li>
              <li className="text-fg-2">
                {address ?? (SHOW_PLACEHOLDERS && <PlaceholderTag status="placeholder">Address</PlaceholderTag>)}
              </li>
              {liveSocial.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                </li>
              ))}
            </Column>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none whitespace-nowrap font-display text-[clamp(1.65rem,10.5vw,13rem)] font-medium uppercase leading-[0.88] tracking-[-0.045em] text-fg/[0.08] md:mt-28"
        >
          Fortune Techcorp
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-nav text-fg-2 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {company.name}. All rights reserved.
          </p>
          <p>A {company.group} company</p>
        </div>
      </div>
    </footer>
  );
}
