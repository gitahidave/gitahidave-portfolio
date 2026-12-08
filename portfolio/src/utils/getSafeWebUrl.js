export function getSafeWebUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return '';

  let url;
  try {
    url = new URL(value, window.location.href);
  } catch (error) {
    console.error('Ignoring invalid portfolio URL:', error);
    return '';
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    console.error(`Ignoring portfolio URL with unsupported protocol: ${url.protocol}`);
    return '';
  }

  return url.href;
}
