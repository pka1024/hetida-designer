// @angular/build:karma serves fonts under /media, but styles.css requests them from /base/media.
// Rewrites the URL instead of using karma's `proxies`, which triggers a Node deprecation warning (DEP0060).
// TODO: try using proxies again after an update. The solution would then be: proxies: {'/base/media/': '/media/'}.
function createMediaMiddleware() {
  return (request, _response, next) => {
    request.url = request.url.replace(/^\/base\/media\//, '/media/');
    next();
  };
}

module.exports = {
  'middleware:media-url-rewrite': ['factory', createMediaMiddleware]
};
