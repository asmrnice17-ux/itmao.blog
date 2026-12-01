interface Env {
  INDEXNOW_KEY?: string;
  INDEXNOW_ADMIN_TOKEN?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

export const onRequestPost = async (context: PagesContext): Promise<Response> => {
  const adminToken = context.env.INDEXNOW_ADMIN_TOKEN;
  const indexNowKey = context.env.INDEXNOW_KEY;

  if (!adminToken || !indexNowKey) {
    return new Response(
      JSON.stringify({ ok: false, error: 'INDEXNOW_KEY or INDEXNOW_ADMIN_TOKEN is not configured in Cloudflare Secrets.' }),
      { status: 503, headers: { 'Content-Type': 'application/json', 'X-Robots-Tag': 'noindex, nofollow' } }
    );
  }

  const authHeader = context.request.headers.get('authorization') || '';
  if (authHeader !== `Bearer ${adminToken}`) {
    return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json', 'X-Robots-Tag': 'noindex, nofollow' },
    });
  }

  let body: { urlList?: string[] };
  try {
    body = await context.request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const urls = Array.isArray(body.urlList)
    ? body.urlList.filter((u) => typeof u === 'string' && u.startsWith('https://itmao.blog/'))
    : [];

  if (!urls.length) {
    return new Response(JSON.stringify({ ok: false, error: 'urlList must contain valid https://itmao.blog/ URLs' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const payload = {
    host: 'itmao.blog',
    key: indexNowKey,
    keyLocation: `https://itmao.blog/${indexNowKey}.txt`,
    urlList: urls.slice(0, 10000),
  };

  const resp = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  return new Response(
    JSON.stringify({
      ok: resp.ok,
      status: resp.status,
      submitted: payload.urlList.length,
    }),
    {
      status: resp.ok ? 200 : 502,
      headers: { 'Content-Type': 'application/json', 'X-Robots-Tag': 'noindex, nofollow' },
    }
  );
};
