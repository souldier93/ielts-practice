import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getSupabaseEnv } from './lib/supabase/env';

export async function proxy(request: NextRequest) {
  const { url, anonKey, isConfigured } = getSupabaseEnv();
  let supabaseResponse = NextResponse.next({
    request,
  });

  if (!isConfigured) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // Refresh session cookie if needed
  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    user = null;
  }

  const pathname = request.nextUrl.pathname;
  const isProtectedApi = pathname.startsWith('/api/');
  const isProtectedPage =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/history') ||
    pathname.startsWith('/attempts') ||
    pathname.startsWith('/vocab') ||
    pathname.startsWith('/skills') ||
    pathname.startsWith('/practice') ||
    pathname.startsWith('/mock-tests');

  if (!user) {
    if (isProtectedApi) {
      return NextResponse.json(
        { error: 'Vui lòng đăng nhập để sử dụng tính năng này.' },
        { status: 401 }
      );
    }

    if (isProtectedPage) {
      const loginUrl = request.nextUrl.clone();
      const targetPath = `${pathname}${request.nextUrl.search}`;
      loginUrl.pathname = '/auth/login';
      loginUrl.search = '';
      loginUrl.searchParams.set('next', targetPath);
      loginUrl.searchParams.set('reason', 'auth_required');
      return NextResponse.redirect(loginUrl);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|manifest\\.webmanifest|icons/|audio/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|wav|mp3)$).*)',
  ],
};
