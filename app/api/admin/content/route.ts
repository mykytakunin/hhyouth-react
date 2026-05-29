import { NextResponse } from 'next/server';
import { getSiteContent, saveSiteContent, type SiteContent } from '@/lib/siteContent';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(await getSiteContent());
}

export async function POST(request: Request) {
  const password = process.env.ADMIN_PASSWORD;
  if (password && request.headers.get('x-admin-password') !== password) {
    return NextResponse.json({ ok: false, error: 'Неверный пароль редактора' }, { status: 401 });
  }

  try {
    const content = await request.json() as SiteContent;
    await saveSiteContent(content);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Не удалось сохранить контент' },
      { status: 400 }
    );
  }
}
