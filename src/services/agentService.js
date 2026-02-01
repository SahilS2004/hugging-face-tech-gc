// n8n Webhook Configuration
const N8N_WEBHOOK_URL = 'https://automation.sayf.in/webhook/69ec3724-0c4c-40d9-b011-d19a90c3e385/chat';

/**
 * Send a message to the n8n AI Agent
 * @param {string} message - The user's message
 * @param {object} tokens - Object containing access tokens for services
 * @param {object} context - Additional context to send
 * @returns {Promise<object>} - The AI agent's response
 */
export async function sendMessageToAgent(message, tokens = {}, context = {}) {
    try {
        const payload = {
            message,
            user_message: message,
            context: 'ai_assistant',
            timestamp: new Date().toISOString(),

            // Access tokens for services
            gmail_access_token: tokens.gmail || '',
            calendar_access_token: tokens.calendar || '',
            keep_access_token: tokens.keep || '',

            // User context
            user_email: context.userEmail || '',
            source: 'tech-gc-frontend',
            ui_version: '1.0',
            theme: 'premium-dark',

            // Auth info
            auth: {
                provider: 'google',
                token_type: 'Bearer',
                scopes: [
                    'https://www.googleapis.com/auth/gmail.readonly',
                    'https://www.googleapis.com/auth/gmail.send',
                    'https://www.googleapis.com/auth/gmail.modify',
                    'https://www.googleapis.com/auth/calendar.readonly',
                    'https://www.googleapis.com/auth/calendar.events',
                    'https://www.googleapis.com/auth/keep.readonly',
                    'https://www.googleapis.com/auth/keep'
                ]
            },

            // Additional context
            ...context
        };

        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return {
            success: true,
            data
        };
    } catch (error) {
        console.error('Error sending message to agent:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

/**
 * Format the agent response for display
 * @param {object} response - The raw response from the agent
 * @returns {string} - Formatted message for display
 */
export function formatAgentResponse(response) {
    if (!response.success) {
        return `Sorry, I encountered an error: ${response.error}`;
    }

    const data = response.data;

    // Handle nested output structure from n8n
    if (data.output) {
        if (data.output.summary) {
            return data.output.summary;
        }
        if (typeof data.output === 'string') {
            return data.output;
        }
    }

    // If the response has a direct summary
    if (data.summary) {
        return data.summary;
    }

    // If it's an array of responses
    if (Array.isArray(data)) {
        const firstWithSummary = data.find(item => item.output?.summary || item.summary);
        if (firstWithSummary) {
            return firstWithSummary.output?.summary || firstWithSummary.summary;
        }
    }

    // Fallback to JSON string
    return JSON.stringify(data, null, 2);
}
