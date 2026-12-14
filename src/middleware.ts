import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE, locales } from "@/i18n/config";
import { negotiateLocale } from "@/i18n/negotiate";

/**
 * Manda quem chega sem idioma na URL (ex.: "/") para "/pt" ou "/en".
 * Ordem: cookie do seletor → idioma do navegador → inglês.
 * URLs que já têm idioma são respeitadas.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (hasLocale) return NextResponse.next();

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(cookie) ? cookie : negotiateLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Ignora arquivos internos do Next, a API e qualquer caminho com extensão (imagens, ícones…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
