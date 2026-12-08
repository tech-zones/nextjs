import AdminPanel from './admin-panel';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-2xl py-10">
      <p className="eyebrow mb-2">Owner only</p>
      <h1 className="font-display text-3xl font-bold text-white">AI mode</h1>
      <AdminPanel />
    </section>
  );
}
