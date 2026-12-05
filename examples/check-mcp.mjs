import assert from 'node:assert/strict'

const resource = new URL('https://uketori.app/api/mcp')
const requestOptions = { redirect: 'error', signal: AbortSignal.timeout(10_000) }
const protocolVersion = '2025-11-25'

const challenge = await fetch(resource, {
  ...requestOptions,
  method: 'POST',
  headers: {
    Accept: 'application/json, text/event-stream',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion,
      capabilities: {},
      clientInfo: { name: 'uketori-mcp-examples', version: '1.0.0' },
    },
  }),
})

assert.equal(challenge.status, 401, 'Expected the live MCP endpoint to ask for OAuth')
const metadataLocation = challenge.headers.get('www-authenticate')?.match(/resource_metadata="([^"]+)"/)?.[1]
await challenge.body?.cancel()
assert.ok(metadataLocation, 'The OAuth challenge must identify the resource metadata URL')

async function readMetadata(url) {
  assert.equal(new URL(url).origin, resource.origin, 'Expected first-party Uketori metadata')
  const response = await fetch(url, requestOptions)
  assert.equal(response.status, 200, 'Could not read metadata at ' + url)
  return response.json()
}

const metadata = await readMetadata(metadataLocation)
assert.equal(metadata.resource, resource.href)
assert.ok(metadata.scopes_supported.includes('sandbox:preview'), 'Expected the form preview permission')
assert.ok(metadata.authorization_servers.includes(resource.origin), 'Expected the Uketori authorization server')

const issuer = await readMetadata(new URL('/.well-known/oauth-authorization-server', resource))
assert.equal(issuer.issuer, resource.origin)
assert.ok(issuer.code_challenge_methods_supported.includes('S256'), 'Expected SHA-256 PKCE support')
assert.ok(issuer.token_endpoint_auth_methods_supported.includes('none'), 'Expected public OAuth client support')
for (const name of ['authorization_endpoint', 'token_endpoint', 'registration_endpoint']) {
  assert.equal(new URL(issuer[name]).origin, resource.origin, 'Expected a first-party ' + name)
}

console.log('Uketori MCP is reachable and requires OAuth.')
console.log('Resource and issuer metadata are available.')
console.log('The server advertises sandbox:preview, S256 PKCE, and client registration.')
