// 파일이 그대로 있는 주소(그림, js, *.html)는 Cloudflare 가 바로 내보내고 이 코드는 돌지 않는다.
// 폴더 주소와 없는 주소만 여기로 온다. GitHub Pages 와 똑같이 움직이게 맞춘 것:
//   /tools/  -> /tools/index.html
//   /about   -> /about.html 이 있으면 그 내용
//   /tools   -> /tools/ 로 301
//   그 밖    -> 404
const NOT_FOUND = `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Page not found | NavalTool</title>
<body style="font:16px/1.6 system-ui,sans-serif;max-width:32em;margin:15vh auto;padding:0 20px">
<h1>Page not found</h1><p>This address does not exist. / 없는 주소예요.</p>
<p><a href="/">NavalTool</a> · <a href="/ko/">한국어</a></p></body></html>`;

export default {
  async fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    const url = new URL(request.url);
    const asset = (path) => {
      const target = new URL(url);
      target.pathname = path;
      return env.ASSETS.fetch(new Request(target, request));
    };
    const found = (res) => res.status !== 404;

    if (url.pathname.endsWith('/')) {
      const page = await asset(url.pathname + 'index.html');
      if (found(page)) return page;
    } else {
      const page = await asset(url.pathname + '.html');
      if (found(page)) return page;
      const folder = await asset(url.pathname + '/index.html');
      if (found(folder)) {
        // 앞에 / 가 여러 개인 주소가 다른 사이트로 넘어가지 않게 전체 주소로 보낸다.
        url.pathname += '/';
        return Response.redirect(url.href, 301);
      }
    }
    return new Response(request.method === 'HEAD' ? null : NOT_FOUND, {
      status: 404,
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  },
};
