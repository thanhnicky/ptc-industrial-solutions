import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { getOrganizationSchema } from "@/lib/schema";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-fluid-h1 font-bold text-foreground sm:text-7xl">404</h1>
        <h2 className="mt-4 text-fluid-h4 font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-fluid-small text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-fluid-small font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-fluid-h4 font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-fluid-small text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-fluid-small font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-fluid-small font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PTC Switchboard – Nhà máy sản xuất tủ điện & thang máng cáp TP.HCM" },
      {
        name: "description",
        content:
          "Công ty Cổ phần Tủ bảng điện PTC – Sản xuất tủ điện hạ thế (MSB, MCC, DB, ATS, Solar) và thang máng cáp theo chuẩn IEC 61439-1/2, ISO 9001:2015 tại TP.HCM. Báo giá theo SLD/BOQ.",
      },
      { name: "author", content: "PTC Switchboard" },
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      // GEO SEO Meta Tags for Local & Search Engines
      { name: "geo.region", content: "VN-SG" },
      { name: "geo.placename", content: "Thủ Đức, Thành phố Hồ Chí Minh" },
      { name: "geo.position", content: "10.8753;106.7725" },
      { name: "ICBM", content: "10.8753, 106.7725" },
      // Open Graph
      { property: "og:site_name", content: "PTC Switchboard" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "vi_VN" },
      { property: "og:image", content: "https://www.tudienptc.vn/nha-may-tu-dien-ptc.jpg" },
      { property: "og:image:secure_url", content: "https://www.tudienptc.vn/nha-may-tu-dien-ptc.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: "Nhà máy sản xuất tủ điện và thang máng cáp PTC Switchboard tại TP.HCM" },
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.tudienptc.vn/nha-may-tu-dien-ptc.jpg" },
      { name: "twitter:image:alt", content: "Nhà máy sản xuất tủ điện và thang máng cáp PTC Switchboard tại TP.HCM" },
    ],
    links: [
      { rel: "canonical", href: "https://www.tudienptc.vn" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/logo-ptc.png", type: "image/png" },
      { rel: "shortcut icon", href: "/logo-ptc.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      // Preload critical resources for LCP optimization
      {
        rel: "preload",
        as: "image",
        href: "/images/nha-may/nha-may-tu-dien-ptc-cong-chinh.webp",
        fetchPriority: "high",
      },
      // Preconnect for external fonts
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      // KaTeX CSS for math rendering
      {
        rel: "stylesheet",
        href: "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css",
        integrity: "sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV",
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(getOrganizationSchema()),
      },
      // KaTeX JS for math rendering - defer to avoid blocking
      {
        src: "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js",
        integrity: "sha384-XjKyOOlGwcjNTAIQHIpgOno0Hl1YQqzUOEleOLALmuqehneUG+vnGctmUb0ZY0l8",
        crossOrigin: "anonymous",
        defer: true,
      },
      {
        src: "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js",
        integrity: "sha384-+VBxd3r6XgURycqtZ117nYw44OOcIax56Z4dCRWbxyPt0Koah1uHoK0o4+/RRE05",
        crossOrigin: "anonymous",
        defer: true,
        onLoad: () => {
          // @ts-ignore - KaTeX types not loaded
          if (window.renderMathInElement) {
            // @ts-ignore
            window.renderMathInElement(document.body, {
              delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
              ],
              throwOnError: false,
            });
          }
        },
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').catch((error) => {
                    console.error('Service Worker registration failed:', error);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  );
}

