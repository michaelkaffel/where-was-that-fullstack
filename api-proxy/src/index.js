// Forwards api.where-was-that.com to the existing Cloud Function, so the
// browser only ever sees our own domain. Paths, query strings, methods,
// headers and bodies pass through unchanged.
const ORIGIN = 'https://us-central1-where-was-that-490000.cloudfunctions.net/whereWasThatServer';

const handleRequest = async (request) => {
    const url = new URL(request.url);
    const target = ORIGIN + url.pathname + url.search;

    // redirect: 'manual' hands the function's 302s (Google OAuth) back to
    // the browser instead of following them inside the Worker.
    return fetch(new Request(target, request), { redirect: 'manual' });
};

export default { fetch: handleRequest };
