/**
 * Utility functions for handling API responses with consistent message notifications
 */

/**
 * Handle API response with automatic message notifications
 * @param {Response} response - Fetch API response
 * @param {Object} messageApi - Message API from useMessageApi hook
 * @param {Object} options - Options for handling the response
 * @returns {Promise<Object>} Parsed response data
 */
export const handleApiResponse = async (response, messageApi, options = {}) => {
    const {
        showSuccess = true,
        showError = true,
        successMessage = null,
        errorMessage = null,
        onSuccess = null,
        onError = null
    } = options;

    try {
        const data = await response.json();

        if (response.ok && data.success) {
            // Success case
            if (showSuccess) {
                const message = successMessage || data.message || 'Operation completed successfully';
                messageApi.success(message);
            }

            if (onSuccess) {
                onSuccess(data);
            }

            return { success: true, data: data.data, message: data.message };
        } else {
            // Error case
            const errorMsg = errorMessage || data.message || 'Operation failed';

            if (showError) {
                messageApi.error(errorMsg);
            }

            if (onError) {
                onError(data);
            }

            return { success: false, error: errorMsg, data };
        }
    } catch (error) {
        // Network or parsing error
        const errorMsg = 'Network error. Please try again.';

        if (showError) {
            messageApi.error(errorMsg);
        }

        if (onError) {
            onError({ message: errorMsg });
        }

        return { success: false, error: errorMsg };
    }
};

/**
 * Make API request with automatic error handling and message notifications
 * @param {string} url - API endpoint URL
 * @param {Object} options - Fetch options
 * @param {Object} messageApi - Message API from useMessageApi hook
 * @param {Object} messageOptions - Options for message handling
 * @returns {Promise<Object>} Response data
 */
export const apiRequest = async (url, options = {}, messageApi, messageOptions = {}) => {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        return await handleApiResponse(response, messageApi, messageOptions);
    } catch (error) {
        const errorMsg = 'Network error. Please try again.';

        if (messageOptions.showError !== false) {
            messageApi.error(errorMsg);
        }

        return { success: false, error: errorMsg };
    }
};

/**
 * Make authenticated API request with automatic token handling
 * @param {string} url - API endpoint URL
 * @param {Object} options - Fetch options
 * @param {Object} messageApi - Message API from useMessageApi hook
 * @param {string} token - Authentication token
 * @param {Object} messageOptions - Options for message handling
 * @returns {Promise<Object>} Response data
 */
export const authenticatedApiRequest = async (url, options = {}, messageApi, token, messageOptions = {}) => {
    const authOptions = {
        ...options,
        headers: {
            ...options.headers,
            'Authorization': `Bearer ${token}`
        }
    };

    return await apiRequest(url, authOptions, messageApi, messageOptions);
};

/**
 * Common API request patterns
 */
export const apiPatterns = {
    /**
     * GET request pattern
     */
    get: (url, messageApi, options = {}) =>
        apiRequest(url, { method: 'GET' }, messageApi, options),

    /**
     * POST request pattern
     */
    post: (url, data, messageApi, options = {}) =>
        apiRequest(url, {
            method: 'POST',
            body: JSON.stringify(data)
        }, messageApi, options),

    /**
     * PUT request pattern
     */
    put: (url, data, messageApi, options = {}) =>
        apiRequest(url, {
            method: 'PUT',
            body: JSON.stringify(data)
        }, messageApi, options),

    /**
     * DELETE request pattern
     */
    delete: (url, messageApi, options = {}) =>
        apiRequest(url, { method: 'DELETE' }, messageApi, options),

    /**
     * Authenticated GET request pattern
     */
    authGet: (url, messageApi, token, options = {}) =>
        authenticatedApiRequest(url, { method: 'GET' }, messageApi, token, options),

    /**
     * Authenticated POST request pattern
     */
    authPost: (url, data, messageApi, token, options = {}) =>
        authenticatedApiRequest(url, {
            method: 'POST',
            body: JSON.stringify(data)
        }, messageApi, token, options),

    /**
     * Authenticated PUT request pattern
     */
    authPut: (url, data, messageApi, token, options = {}) =>
        authenticatedApiRequest(url, {
            method: 'PUT',
            body: JSON.stringify(data)
        }, messageApi, token, options),

    /**
     * Authenticated DELETE request pattern
     */
    authDelete: (url, messageApi, token, options = {}) =>
        authenticatedApiRequest(url, { method: 'DELETE' }, messageApi, token, options)
}; 