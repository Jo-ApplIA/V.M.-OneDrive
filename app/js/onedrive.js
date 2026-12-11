// Connecteur OneDrive (Microsoft Graph) - v0.1 squelette
// Usage : renseigner CLIENT_ID (Azure AD) puis appeler initOneDrive().
// Fichiers de la machine stockes dans /VM/ sur OneDrive.

const CLIENT_ID = window.VM_OD_CLIENT_ID || ''; // a injecter via config, jamais en dur
const SCOPES = ['Files.ReadWrite.All', 'User.Read'];
const GRAPH = 'https://graph.microsoft.com/v1.0';

let accessToken = null;

async function initOneDrive() {
  if (!CLIENT_ID) { console.warn('CLIENT_ID manquant : mode local.'); return false; }
  const msal = new msal.PublicClientApplication({
    auth: { clientId: CLIENT_ID, authority: 'https://login.microsoftonline.com/consumers' },
    cache: { cacheLocation: 'sessionStorage' }
  });
  await msal.initialize();
  const login = await msal.loginPopup({ scopes: SCOPES });
  const res = await msal.acquireTokenSilent({ scopes: SCOPES, account: login.account })
    .catch(() => msal.acquireTokenPopup({ scopes: SCOPES }));
  accessToken = res.accessToken;
  return true;
}

async function odWriteFile(name, content) {
  const r = await fetch(GRAPH + '/me/drive/root:/VM/' + name + ':/content', {
    method: 'PUT',
    headers: { Authorization: 'Bearer ' + accessToken, 'Content-Type': 'text/plain' },
    body: content
  });
  if (!r.ok) throw new Error('Graph write ' + r.status);
  return r.json();
}

async function odReadFile(name) {
  const r = await fetch(GRAPH + '/me/drive/root:/VM/' + name + ':/content', {
    headers: { Authorization: 'Bearer ' + accessToken }
  });
  if (!r.ok) throw new Error('Graph read ' + r.status);
  return r.text();
}

async function odListFiles() {
  const r = await fetch(GRAPH + '/me/drive/root:/VM:/children', {
    headers: { Authorization: 'Bearer ' + accessToken }
  });
  if (!r.ok) throw new Error('Graph list ' + r.status);
  const j = await r.json();
  return (j.value || []).map(f => f.name);
}
