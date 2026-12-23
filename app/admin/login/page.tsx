import { login } from '../actions';
export const metadata = { title: 'Admin sign in', robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="admin-login">
      <aside className="admin-login-aside">
        <a href="/" className="font-serif text-3xl">SK.</a>
        <div><p className="eyebrow">Private workspace / 01</p><h2 className="mt-5">A considered space to manage the work.</h2></div>
        <p className="text-sm text-[#A9B2C3]">SOPHIA KYLA MAGADAN · ADMIN</p>
      </aside>
      <section className="admin-login-main">
        <div className="admin-login-card">
          <p className="eyebrow">Studio access</p>
          <h1 className="mt-4 font-serif">Welcome back.</h1>
          <p className="mt-3 text-sm leading-7 text-muted">Sign in to manage your website, projects, and inquiries.</p>
          <form action={login} className="mt-8 space-y-5">
            <label className="block text-sm text-muted">Email address
              <input name="email" type="email" required autoComplete="email" className="field mt-2" /></label>
            <label className="block text-sm text-muted">Password
              <input name="password" type="password" required autoComplete="current-password" className="field mt-2" /></label>
            {error && <p role="alert" className="text-sm text-red-700">Email or password is incorrect.</p>}
            <button className="btn btn-primary w-full">Sign in <span>↗</span></button>
          </form>
          <a href="/" className="mt-7 inline-flex text-sm text-muted hover:text-ink">← Return to website</a>
        </div>
      </section>
    </main>
  );
}
