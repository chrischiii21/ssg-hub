import { defineMiddleware } from 'astro:middleware';
import { createSupabaseServerClient } from './lib/auth';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  // Only protect officer routes
  if (!pathname.startsWith('/officer')) return next();
  // Login page is always public
  if (pathname === '/officer/login') return next();

  const supabase = createSupabaseServerClient(context.request, context.cookies);
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return context.redirect('/officer/login');
  }

  // Attach user to locals so pages can access it
  context.locals.user = user;

  // Load profile
  const { data: profile, error: profileError } = await supabase
    .from('officer_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (profileError) {
    console.error('[Middleware] Profile query error:', profileError.message, profileError.code);
  }

  if (!profile) {
    await supabase.auth.signOut();
    return context.redirect('/officer/login?error=noprofile');
  }

  if (!profile.is_active) {
    await supabase.auth.signOut();
    return context.redirect('/officer/login?error=inactive');
  }

  context.locals.profile = profile;

  return next();
});
