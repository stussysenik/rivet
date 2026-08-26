export async function POST(request: Request) {
  const { email } = (await request.json()) as { email?: string };

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ error: "valid email required" }, { status: 400 });
  }

  console.log(`[waitlist] ${email}`);
  return Response.json({ ok: true });
}
