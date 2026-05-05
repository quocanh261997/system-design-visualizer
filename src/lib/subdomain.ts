export function isAppSubdomain(): boolean {
  const host = window.location.hostname
  return host.startsWith('app.')
}

export function getAppUrl(): string {
  const { protocol, hostname, port } = window.location
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `${protocol}//app.localhost${port ? `:${port}` : ''}`
  }
  if (hostname.startsWith('app.')) {
    return window.location.origin
  }
  return `${protocol}//app.${hostname}${port ? `:${port}` : ''}`
}
