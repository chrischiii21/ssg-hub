import type { APIRoute } from 'astro';
import { createSupabaseServerClient } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const form = await request.formData();
  const email = form.get('email')?.toString() ?? '';
  const password = form.get('password')?.toString() ?? '';

  if (!email || !password) {
    return redirect('/officer/login?error=invalid');
  }

  const supabase = createSupabaseServerClient(request, cookies);
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return redirect('/officer/login?error=invalid');
  }

  // Session cookies are now set by createSupabaseServerClient.setAll()
  return redirect('/officer/dashboard');
};
