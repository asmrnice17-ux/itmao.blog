import { AFF_REDIRECT_MAP, ALLOWED_AFF_HOSTS } from './aff-map.generated';

interface Env {
  AFF_ANALYTICS?: {
    writeDataPoint: (point: {
      blobs?: string[];
      doubles?: number[];
      indexes?: string[];
    }) => void;
  };
}

interface PagesContext {
  params: { slug?: string };
  request: Request;
  env: Env;
}

export const onRequestGet = async (context: PagesContext): Promise<Response> => {
  const rawSlug = String(context.params.slug || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]/g, '');

  const target = AFF_REDIRECT_MAP[rawSlug];
  if (!target) {
    return new Response('Airport shortlink not found.', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'no-store',
      },
    });
  }

  // Strict open-redirect defense: verify destination protocol and host allowlist
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(target.url);
  } catch {
    return new Response('Invalid redirect configuration.', { status: 500 });
  }

  if (parsedUrl.protocol !== 'https:' || !ALLOWED_AFF_HOSTS.has(parsedUrl.hostname)) {
    return new Response('Blocked untrusted redirect host.', {
      status: 403,
      headers: { 'X-Robots-Tag': 'noindex, nofollow' },
    });
  }

  // Privacy-friendly telemetry (no IP, no cookies, no PII — only slug, referrer path/host, source param & country)
  const reqUrl = new URL(context.request.url);
  const srcParam = (reqUrl.searchParams.get('src') || 'direct').slice(0, 64);
  const refererHeader = context.request.headers.get('referer') || '';
  let refererPath = 'direct';
  try {
    if (refererHeader) {
      const refUrl = new URL(refererHeader);
      refererPath = `${refUrl.hostname}${refUrl.pathname}`.slice(0, 120);
    }
  } catch {
    refererPath = 'unknown';
  }
  const country = (context.request.headers.get('cf-ipcountry') || 'XX').slice(0, 8);

  try {
    context.env?.AFF_ANALYTICS?.writeDataPoint({
      blobs: [rawSlug, target.affId, srcParam, refererPath, country],
      doubles: [1],
      indexes: [rawSlug],
    });
  } catch {
    // Telemetry failures must never block redirect
  }

  console.log(
    JSON.stringify({
      event: 'aff_click',
      slug: rawSlug,
      affId: target.affId,
      src: srcParam,
      referer: refererPath,
      country,
      ts: new Date().toISOString(),
    })
  );

  return new Response(null, {
    status: 302,
    headers: {
      Location: parsedUrl.toString(),
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store, max-age=0',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  });
};
