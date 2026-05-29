import { AdminEditor } from '@/components/admin/AdminEditor';
import { getSiteContent } from '@/lib/siteContent';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const content = await getSiteContent();
  const storageMode = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? 'Supabase' : 'local JSON';
  return <AdminEditor initialContent={content} storageMode={storageMode} />;
}
