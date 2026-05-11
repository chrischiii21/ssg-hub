import { createServerClient, parseCookieHeader, serializeCookieHeader } from '@supabase/ssr';
import type { AstroCookies } from 'astro';

/** Server-side Supabase client — reads session from Cookie header, writes via AstroCookies */
export function createSupabaseServerClient(request: Request, cookies: AstroCookies) {
  return createServerClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          // Must use the raw Cookie header — AstroCookies.toString() is not a cookie string
          return parseCookieHeader(request.headers.get('Cookie') ?? '');
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            // Strip `secure` flag on localhost (HTTP) — browsers won't send secure cookies over HTTP
            const safeOptions = {
              ...options,
              secure: import.meta.env.PROD ? (options?.secure ?? true) : false,
              sameSite: options?.sameSite ?? 'lax',
              path: options?.path ?? '/',
            };
            cookies.set(name, value, safeOptions as any);
          });
        }
      }
    }
  );
}

/** Role definitions and their allowed dashboard views */
export const ROLE_ACCESS: Record<string, string[]> = {
  superadmin: ['view-dashboard', 'view-council', 'view-legislative', 'view-audit', 'view-helpdesk', 'view-settings', 'view-users'],
  vp:         ['view-dashboard', 'view-council', 'view-legislative'],
  finance:    ['view-dashboard', 'view-audit'],
  legislative:['view-dashboard', 'view-legislative'],
};

/** Roles that can edit council members */
export const COUNCIL_EDIT_ROLES = ['superadmin', 'vp'];

/** Roles that can manage users */
export const USER_ADMIN_ROLES = ['superadmin'];

export type OfficerRole = 'superadmin' | 'vp' | 'finance' | 'legislative';

export interface OfficerProfile {
  id: string;
  full_name: string;
  email: string;
  role: OfficerRole;
  is_active: boolean;
  created_at: string;
}
