export { default } from "next-auth/middleware"

export const config = {
  matcher: ["/inicio/:path*", "/lecciones/:path*", "/evaluaciones/:path*"],
}
