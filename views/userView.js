const formatResponse = (message, data = null, status = 'success', statusCode = 200) => {
    const response = {
        status: status,
        message: message
    };
    if (data !== null) {
        response.data = data;
    }
    return { response, statusCode };
};

const formatError = (message, statusCode = 400) => {
    return formatResponse(message, null, 'error', statusCode);
};

module.exports = {
    formatResponse,
    formatError
};