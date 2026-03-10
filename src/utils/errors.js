
// Temel hata sınıfı

class BaseError extends Error {
    constructor(message, statusCode,errorCode) {
        super(message);
        this.statusCode = statusCode;
        this.errorCode = errorCode;
        this.isOperational = true; // Hata türünü belirtmek için
        Error.captureStackTrace(this, this.constructor);
    }
}

// HTTP Hatası

class BadRequest extends BaseError {
    constructor(message = "Bad Request", errorCode = "BAD_REQUEST") {
        super(message, 400, errorCode);
    }
}


// Yetkisiz Erişim Hatası
class Unauthorized extends BaseError {
    constructor(message = "Unauthorized", errorCode = "UNAUTHORIZED") {
        super(message, 401, errorCode);
    }
}

// Erişim Engellendi Hatası
class Forbidden extends BaseError {
    constructor(message = "Forbidden", errorCode = "FORBIDDEN") {
        super(message, 403, errorCode);
    }
}

// Kaynak Bulunamadı Hatası
class NotFound extends BaseError {
    constructor(message = "Not Found", errorCode = "NOT_FOUND") {
        super(message, 404, errorCode);
    }
}

// Sunucu Hatası
class InternalServerError extends BaseError {
    constructor(message = "Internal Server Error", errorCode = "INTERNAL_SERVER_ERROR") {
        super(message, 500, errorCode);
    }
}

export { BaseError, BadRequest, Unauthorized, Forbidden, NotFound, InternalServerError };
