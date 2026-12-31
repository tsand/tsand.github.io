const destinations = new Map([
  ['cv', 'https://theisensanders.com/Theisen_Sanders_CV.pdf'],
  ['github', 'https://github.com/tsand'],
  ['linkedin', 'https://linkedin.com/in/theisensanders'],
  ['calendar', 'https://calendar.app.google/6ffs3d3XKguYKkHS7'],
  ['cove', 'https://covetogether.com/'],
  ['workiva', 'https://www.workiva.com/'],
]);

const sources = new Set([
  'website', 'cv', 'fractional-cto', 'startup-cto', 'principal-engineer', 'short', 'test',
]);

export default {
  fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const url = new URL(request.url);
    const link = url.pathname.slice(1).replace(/\/$/, '');
    const destination = destinations.get(link);
    if (!destination) return new Response(null, { status: 404 });

    const prefetch = ['Purpose', 'Sec-Purpose'].some(
      name => request.headers.get(name)?.includes('prefetch'),
    );
    if (request.method === 'GET' && !prefetch) {
      const from = url.searchParams.get('from');
      const source = sources.has(from) ? from : 'direct';
      try {
        env.CLICKS.writeDataPoint({ indexes: [link], blobs: [source] });
      } catch {
        // Analytics failures must not break links in distributed PDFs.
      }
    }

    return new Response(null, {
      status: 302,
      headers: {
        Location: destination,
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer',
        'X-Robots-Tag': 'noindex',
      },
    });
  },
};
