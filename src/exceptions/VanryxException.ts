export class VanryxException extends Error {
    constructor(public message: string, public statusCode?: number) {
        super(message);
        this.name = 'VanryxException';
    }
}

export class AuthenticationException extends VanryxException {
    constructor(message = 'Unauthorized') {
        super(message, 401);
        this.name = 'AuthenticationException';
    }
}

export class ForbiddenException extends VanryxException {
    constructor(message = 'Forbidden') {
        super(message, 403);
        this.name = 'ForbiddenException';
    }
}

export class ValidationError extends VanryxException {
    constructor(message = 'Validation Error') {
        super(message, 422);
        this.name = 'ValidationError';
    }
}

export class RateLimitException extends VanryxException {
    constructor(message = 'Too Many Requests') {
        super(message, 429);
        this.name = 'RateLimitException';
    }
}

export class ServiceUnavailableException extends VanryxException {
    constructor(message = 'Service Unavailable') {
        super(message, 503);
        this.name = 'ServiceUnavailableException';
    }
}
