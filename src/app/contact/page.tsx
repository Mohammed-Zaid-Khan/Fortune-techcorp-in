import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { NodeField } from "@/components/brand/NodeField";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { TextReveal } from "@/components/animation/TextReveal";
import { FadeUp } from "@/components/animation/FadeUp";
import { ContactForm } from "@/components/forms/ContactForm";
import { contact } from "@/data/site";
import { liveValue } from "@/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Fortune Techcorp about your project, partnership or enquiry.",
};

export default function ContactPage() {
  const email = liveValue(contact.email);
  const phone = liveValue(contact.phone);
  const address = liveValue(contact.address);

  return (
    <Section theme="light" padded={false} aria-labelledby="page-title" className="isolate min-h-svh overflow-hidden pb-16 pt-28 md:pb-32 md:pt-36">
      <NodeField className="absolute inset-0 -z-10 size-full text-fg/[0.08]" seed={61} count={34} />
      <div className="container-site flex flex-col gap-12 md:gap-24">
        <div className="flex flex-col gap-6">
          <FadeUp y={12}>
            <p className="label text-fg-2">CONTACT</p>
          </FadeUp>
          <TextReveal as="h1" id="page-title" on="load" delay={0.1} className="max-w-[14em] font-display text-display uppercase">
            Have a challenge? Let&apos;s build the solution.
          </TextReveal>
        </div>

        <div className="grid-12 gap-y-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <ContactForm fallbackEmail={email} />
          </div>

          <aside aria-label="Contact details" className="col-span-4 flex flex-col gap-8 md:col-span-8 lg:col-span-4 lg:col-start-9">
            <div className="flex flex-col gap-2">
              <p className="label text-fg-2">Email</p>
              {email ? (
                <a href={`mailto:${email}`} className="text-lead break-all underline-offset-4 hover:underline">
                  {email}
                </a>
              ) : (
                <PlaceholderTag status="placeholder">Add verified email</PlaceholderTag>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <p className="label text-fg-2">Phone</p>
              {phone ? (
                <a href={`tel:${phone}`} className="text-lead underline-offset-4 hover:underline">
                  {phone}
                </a>
              ) : (
                <PlaceholderTag status="placeholder">Add verified phone</PlaceholderTag>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <p className="label text-fg-2">Address</p>
              {address ? (
                <p className="text-lead">{address}</p>
              ) : (
                <PlaceholderTag status="placeholder">Add verified address</PlaceholderTag>
              )}
            </div>
          </aside>
        </div>
      </div>
    </Section>
  );
}
