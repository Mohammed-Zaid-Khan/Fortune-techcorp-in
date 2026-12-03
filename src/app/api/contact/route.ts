import { z } from "zod";

/**
 * PREVIEW contact endpoint. It validates the enquiry and writes it to the
 * server log only; nothing is emailed or stored. Replace with a real
 * integration (email service, CRM, form provider) or point
 * NEXT_PUBLIC_CONTACT_ENDPOINT at one.
 */
const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  enquiry: z.string().trim().min(1).max(80),
  message: z.string().trim().min(1).max(4000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return Response.json({ ok: false }, { status: 422 });
  console.info("[contact:preview]", JSON.stringify({ ...parsed.data, at: new Date().toISOString() }));
  return Response.json({ ok: true });
}
