# HHYOUTH CMS and deploy guide

## Local editing

Admin: `http://localhost:3001/admin`

Local password is in `.env.local`:

```txt
ADMIN_PASSWORD=31FE62B9
```

Without Supabase env vars, content is saved to `data/siteContent.json`, and uploaded images are saved to `public/uploads/`.

## Production setup

Use Vercel for hosting and Supabase for editable content.

### 1. Supabase

1. Create a free Supabase project.
2. Open SQL Editor.
3. Run `supabase/schema.sql`.
4. Go to Project Settings -> API.
5. Copy:
   - Project URL
   - `service_role` key

The app uses:

```txt
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
SUPABASE_BUCKET=site-media
```

### 2. Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add Environment Variables:

```txt
ADMIN_PASSWORD=your-private-editor-password
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_BUCKET=site-media
```

4. Deploy.

After deploy:

- site: `https://your-project.vercel.app`
- admin: `https://your-project.vercel.app/admin`

## What can be edited

- header, menu, and location;
- hero text, lines, CTA, background image, and signature;
- events;
- bestiary people, photos, and hover text;
- merch;
- submit/collaboration block;
- footer and social links.

Images uploaded in production go to Supabase Storage bucket `site-media`.
