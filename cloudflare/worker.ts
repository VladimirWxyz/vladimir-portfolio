interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === 'www.vladimirwdev.com' || url.protocol !== 'https:') {
      url.protocol = 'https:';
      if (url.hostname === 'www.vladimirwdev.com') {
        url.hostname = 'vladimirwdev.com';
      }
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
