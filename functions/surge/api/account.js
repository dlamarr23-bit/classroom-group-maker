// Cloudflare Pages Function
// Put this file in your class-tools repo at:  functions/surge/api/account.js
//
// It answers requests to  https://classroom-group-maker.pages.dev/surge/api/account
// and passes them along to the Surge Showdown server. The school computer only
// ever talks to pages.dev (which the filter allows); Cloudflare talks to
// workers.dev on its side, where the filter can't see it.

const UPSTREAM = "https://surge-showdown.placerita.workers.dev/surge/api/account";

export async function onRequest({ request }) {
  const incoming = new URL(request.url);
  const target = UPSTREAM + incoming.search;

  const headers = new Headers(request.headers);
  headers.delete("host");

  const init = {
    method: request.method,
    headers,
    redirect: "manual",
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  const upstream = await fetch(target, init);

  // Pass the answer straight back to the page.
  const outHeaders = new Headers(upstream.headers);
  outHeaders.delete("access-control-allow-origin"); // same address now, not needed
  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: outHeaders,
  });
}
