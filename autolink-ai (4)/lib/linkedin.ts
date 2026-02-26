
// Helper to get the API base URL (always use backend for OAuth redirect)
const getApiBaseUrl = () => {
  // For OAuth redirect_uri, ALWAYS use the backend URL
  if (typeof window !== 'undefined') {
    // In browser, check if we're in development
    const hostname = window.location.hostname;
    const port = window.location.port;
    
    // For localhost/127.0.0.1 development, use backend port 3000
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return `http://${hostname}:3000`;
    }
    
    // For production, use the production backend URL
    return process.env.REACT_APP_API_URL || process.env.NEXT_PUBLIC_BASE_URL || 'https://autolink-ai-d933.vercel.app';
  }
  
  // Server-side fallback
  return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
};

export const LINKEDIN_CONFIG = {
  clientId: '86j7ddjv9w7b8m',
  // OAuth redirect URI always goes to backend
  get redirectUri() {
    return `${getApiBaseUrl()}/api/linkedin/callback`;
  },
  scopes: ['openid', 'profile', 'email', 'w_member_social'],
};

export const generateLinkedInAuthUrl = (userId: string) => {
  // Encode userId in state to identify the user when LinkedIn calls back the server
  const statePayload = JSON.stringify({ 
    userId, 
    nonce: Math.random().toString(36).substring(2, 15) 
  });
  const state = btoa(statePayload);

  // Use the correct backend URL for redirect
  const redirectUri = `${getApiBaseUrl()}/api/linkedin/callback`;

  const url = new URL('https://www.linkedin.com/oauth/v2/authorization');
  url.searchParams.append('response_type', 'code');
  url.searchParams.append('client_id', LINKEDIN_CONFIG.clientId);
  url.searchParams.append('redirect_uri', redirectUri);
  url.searchParams.append('state', state);
  url.searchParams.append('scope', LINKEDIN_CONFIG.scopes.join(' '));

  return url.toString();
};
