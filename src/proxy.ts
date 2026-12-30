import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Todo menos la API, los archivos internos y los que tienen extension.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"]
};
