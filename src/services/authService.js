// Google OAuth Configuration
// You need to create a project in Google Cloud Console and get these credentials
// 1. Go to https://console.cloud.google.com/
// 2. Create a new project or select existing one
// 3. Enable Gmail API, Calendar API, and Keep API
// 4. Create OAuth 2.0 credentials (Web application)
// 5. Add http://localhost:5173 to authorized redirect URIs

export const GOOGLE_CONFIG = {
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '621189258414-q5bc5evb6aoss7588439avluoq4i750p.apps.googleusercontent.com',
    redirectUri: window.location.origin,
    scopes: {
        gmail: [
            'https://www.googleapis.com/auth/gmail.readonly',
            'https://www.googleapis.com/auth/gmail.send',
            'https://www.googleapis.com/auth/gmail.modify'
        ],
        calendar: [
            'https://www.googleapis.com/auth/calendar.readonly',
            'https://www.googleapis.com/auth/calendar.events'
        ],
        keep: [
            'https://www.googleapis.com/auth/keep.readonly',
            'https://www.googleapis.com/auth/keep'
        ]
    }
};

// Token storage keys
const TOKEN_STORAGE_PREFIX = 'google_auth_';

// Service configuration
export const SERVICES = [
    {
        id: 'gmail',
        name: 'Gmail',
        description: 'Read, send, and organize your emails with AI assistance',
        icon: 'Mail',
        color: '#ea4335',
        scopes: GOOGLE_CONFIG.scopes.gmail
    },
    {
        id: 'calendar',
        name: 'Google Calendar',
        description: 'Manage events, set reminders, and schedule meetings',
        icon: 'Calendar',
        color: '#4285f4',
        scopes: GOOGLE_CONFIG.scopes.calendar
    },
    {
        id: 'keep',
        name: 'Google Keep',
        description: 'Create notes, lists, and reminders with ease',
        icon: 'StickyNote',
        color: '#fbbc04',
        scopes: GOOGLE_CONFIG.scopes.keep
    }
];

/**
 * Get stored token for a service
 */
export function getStoredToken(serviceId) {
    const key = `${TOKEN_STORAGE_PREFIX}${serviceId}`;
    const stored = localStorage.getItem(key);

    if (!stored) return null;

    try {
        const tokenData = JSON.parse(stored);

        // Check if token is expired (with 5 minute buffer)
        const now = Date.now();
        const expiresAt = tokenData.expiresAt;
        const bufferMs = 5 * 60 * 1000; // 5 minutes

        if (now >= expiresAt - bufferMs) {
            // Token expired or about to expire
            localStorage.removeItem(key);
            return null;
        }

        return tokenData;
    } catch (e) {
        localStorage.removeItem(key);
        return null;
    }
}

/**
 * Store token for a service
 */
export function storeToken(serviceId, tokenData) {
    const key = `${TOKEN_STORAGE_PREFIX}${serviceId}`;
    localStorage.setItem(key, JSON.stringify(tokenData));
}

/**
 * Remove token for a service
 */
export function removeToken(serviceId) {
    const key = `${TOKEN_STORAGE_PREFIX}${serviceId}`;
    localStorage.removeItem(key);
}

/**
 * Check if a service is connected
 */
export function isServiceConnected(serviceId) {
    return getStoredToken(serviceId) !== null;
}

/**
 * Get all connected services
 */
export function getConnectedServices() {
    return SERVICES.filter(service => isServiceConnected(service.id));
}

/**
 * Validate token with Google API
 */
export async function validateToken(accessToken) {
    try {
        const response = await fetch(
            `https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=${accessToken}`,
            {
                headers: {
                    'Accept': 'application/json'
                }
            }
        );

        if (!response.ok) {
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('Token validation error:', error);
        return null;
    }
}

/**
 * Generate OAuth URL for a service
 */
export function getOAuthUrl(serviceId) {
    const service = SERVICES.find(s => s.id === serviceId);
    if (!service) throw new Error(`Unknown service: ${serviceId}`);

    const params = new URLSearchParams({
        client_id: GOOGLE_CONFIG.clientId,
        redirect_uri: GOOGLE_CONFIG.redirectUri,
        response_type: 'token',
        scope: service.scopes.join(' '),
        state: serviceId,
        include_granted_scopes: 'true',
        prompt: 'consent'
    });

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

/**
 * Parse OAuth callback from URL hash
 */
export function parseOAuthCallback() {
    const hash = window.location.hash;
    if (!hash) return null;

    const params = new URLSearchParams(hash.substring(1));
    const accessToken = params.get('access_token');
    const expiresIn = params.get('expires_in');
    const state = params.get('state'); // This is the serviceId
    const error = params.get('error');

    if (error) {
        console.error('OAuth error:', error);
        return { error };
    }

    if (!accessToken) return null;

    return {
        accessToken,
        expiresIn: parseInt(expiresIn, 10),
        serviceId: state
    };
}

/**
 * Handle OAuth callback and store token
 */
export async function handleOAuthCallback() {
    const callbackData = parseOAuthCallback();

    if (!callbackData) return null;
    if (callbackData.error) return { error: callbackData.error };

    const { accessToken, expiresIn, serviceId } = callbackData;

    // Validate the token
    const tokenInfo = await validateToken(accessToken);

    if (!tokenInfo) {
        return { error: 'Invalid token' };
    }

    // Calculate expiration time
    const expiresAt = Date.now() + (expiresIn * 1000);

    // Store the token
    const tokenData = {
        accessToken,
        expiresAt,
        email: tokenInfo.email,
        scope: tokenInfo.scope,
        tokenInfo
    };

    storeToken(serviceId, tokenData);

    // Clear the hash from URL
    window.history.replaceState(null, '', window.location.pathname);

    return { success: true, serviceId, tokenData };
}

/**
 * Initiate OAuth flow for a service
 */
export function initiateOAuth(serviceId) {
    const url = getOAuthUrl(serviceId);
    window.location.href = url;
}

/**
 * Disconnect a service
 */
export function disconnectService(serviceId) {
    removeToken(serviceId);
}

/**
 * Get time remaining until token expires (in seconds)
 */
export function getTokenTimeRemaining(serviceId) {
    const token = getStoredToken(serviceId);
    if (!token) return 0;

    const remaining = Math.max(0, token.expiresAt - Date.now());
    return Math.floor(remaining / 1000);
}

/**
 * Format time remaining as human readable string
 */
export function formatTimeRemaining(seconds) {
    if (seconds <= 0) return 'Expired';

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
        return `${minutes}m ${secs}s`;
    } else {
        return `${secs}s`;
    }
}
