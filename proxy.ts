import { NextResponse, type NextRequest } from "next/server";

/**
 * L'italiano vive sulla radice: "/" mostra la pagina /it (riscrittura interna, l'indirizzo resta "/"),
 * mentre "/it" reindirizza a "/" per non avere due indirizzi con lo stesso contenuto
 * (le risorse sotto /it, come /it/opengraph-image, restano servite normalmente).
 * Le altre lingue (/en, /ro, /de) non passano di qui.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/") return NextResponse.rewrite(new URL("/it", request.url));
  const url = request.nextUrl.clone();
  url.pathname = "/";
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: ["/", "/it"] };
