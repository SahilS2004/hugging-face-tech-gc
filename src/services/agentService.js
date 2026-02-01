// Local Backend Configuration
const BACKEND_URL = 'http://localhost:3001/chat';

/**
 * Send a message to the AI Agent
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

            // Access tokens for services (for future use)
            gmail_access_token: tokens.gmail || '',
            calendar_access_token: tokens.calendar || '',
            keep_access_token: tokens.keep || '',

            // User context
            user_email: context.userEmail || '',
            ...context
        };

        const response = await fetch(BACKEND_URL, {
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

    // Handle output structure
    if (data.output?.summary) {
        return data.output.summary;
    }

    if (data.summary) {
        return data.summary;
    }

    if (typeof data === 'string') {
        return data;
    }

    return JSON.stringify(data, null, 2);
}
