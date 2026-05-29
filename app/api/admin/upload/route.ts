import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const bucket = process.env.SUPABASE_BUCKET || 'site-media';

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, '');
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}

function safeName(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9._-]/g, '')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

export async function POST(request: Request) {
  const password = process.env.ADMIN_PASSWORD;
  if (password && request.headers.get('x-admin-password') !== password) {
    return NextResponse.json({ ok: false, error: 'Неверный пароль редактора' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: 'Файл не найден' }, { status: 400 });
    }

    if (!allowedTypes.has(file.type)) {
      return NextResponse.json({ ok: false, error: 'Можно загружать только изображения' }, { status: 400 });
    }

    const filename = `${Date.now()}-${safeName(file.name) || 'image'}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    const supabase = getSupabaseConfig();

    if (supabase) {
      const objectPath = `uploads/${filename}`;
      const uploadResponse = await fetch(`${supabase.url}/storage/v1/object/${bucket}/${objectPath}`, {
        method: 'POST',
        headers: {
          apikey: supabase.key,
          authorization: `Bearer ${supabase.key}`,
          'content-type': file.type,
          'x-upsert': 'false'
        },
        body: bytes
      });

      if (!uploadResponse.ok) {
        const details = await uploadResponse.text();
        return NextResponse.json({ ok: false, error: `Supabase upload failed: ${details}` }, { status: 400 });
      }

      return NextResponse.json({ ok: true, path: `${supabase.url}/storage/v1/object/public/${bucket}/${objectPath}` });
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), bytes);

    return NextResponse.json({ ok: true, path: `/uploads/${filename}` });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : 'Не удалось загрузить изображение' },
      { status: 400 }
    );
  }
}
