# API Documentation & Contract Management

This directory contains the API contracts and schemas for the AstroWisdom backend API.

## 📁 Contents

- `openapi.yaml` - Complete OpenAPI 3.0 specification
- `schemas/` - JSON Schema definitions for request/response objects
  - `auth.json` - Authentication schemas
  - `astrologer.json` - Astrologer entity schema
  - `chat-message.json` - Chat message schema
  - `wallet-transaction.json` - Wallet transaction schema
  - `report.json` - Astrology report schema

## 🔄 API Contract Change Procedure

### Making Changes to the API Contract

When making changes to the API, follow these steps to ensure frontend and backend teams stay synchronized:

#### 1. **Propose the Change**

- Create a new branch: `api-contract/<feature-name>`
- Update the relevant files:
  - `openapi.yaml` for endpoint changes
  - JSON schema files for data model changes
- Add a clear description of the change in your commit message

#### 2. **Review Process**

Before merging:
- **Frontend Review**: Frontend team must review and approve changes
- **Backend Review**: Backend team must review implementation feasibility
- **Breaking Changes**: Require explicit approval from both teams

#### 3. **Version the Change**

**Non-Breaking Changes** (can be deployed immediately):
- Adding new optional fields
- Adding new endpoints
- Adding new enum values (if code handles unknown values)

**Breaking Changes** (require coordination):
- Removing fields
- Changing field types
- Renaming fields
- Changing required fields
- Removing endpoints
- Changing status codes

For breaking changes:
1. Version the API endpoint (e.g., `/api/v2/astrologers`)
2. Maintain both versions during transition period
3. Add deprecation warnings to old version
4. Communicate timeline for deprecation

#### 4. **Update Documentation**

When changing the contract:
- Update `openapi.yaml`
- Update relevant JSON schema files
- Update `CHANGELOG.md` with the changes
- Update frontend `.env.example` if needed
- Update Postman collection (if maintained)

#### 5. **Communication**

Before deploying changes:
1. Notify team in #api-changes channel
2. Update API changelog
3. For breaking changes, provide migration guide
4. Schedule deployment with both teams

## 📝 HTTP Status Codes

### Standard Status Codes Used

**Success (2xx)**
- `200 OK` - Successful GET, PUT, PATCH requests
- `201 Created` - Successful POST requests creating resources
- `204 No Content` - Successful DELETE requests

**Client Errors (4xx)**
- `400 Bad Request` - Invalid request body or parameters
- `401 Unauthorized` - Missing or invalid authentication token
- `403 Forbidden` - User lacks permission for the resource
- `404 Not Found` - Resource doesn't exist
- `409 Conflict` - Resource already exists (e.g., duplicate user)
- `422 Unprocessable Entity` - Validation failed
- `429 Too Many Requests` - Rate limit exceeded

**Server Errors (5xx)**
- `500 Internal Server Error` - Unexpected server error
- `503 Service Unavailable` - Server temporarily unavailable

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

Token expiration: 7 days (configurable)
Refresh token expiration: 30 days

## 📊 Pagination

List endpoints support pagination with these query parameters:

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)

Response format:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
```

## 🔍 Filtering & Sorting

List endpoints may support:
- **Filtering**: `?category=vedic&isOnline=true`
- **Sorting**: `?sortBy=rating&order=desc`
- **Search**: `?search=<query>`

See individual endpoint documentation for available filters.

## 📅 Date/Time Format

All timestamps use ISO 8601 format:
- `2025-10-28T10:30:00Z` (UTC)
- Frontend should convert to user's local timezone

## 💱 Currency

Default currency: `INR` (Indian Rupees)
Amounts are in the smallest unit (paise for INR)

## 🚨 Error Response Format

All errors follow this format:

```json
{
  "error": "Error Type",
  "message": "Human-readable error message",
  "details": {
    "field": "Specific error details"
  },
  "timestamp": "2025-10-28T10:30:00Z",
  "path": "/api/endpoint",
  "requestId": "req_abc123"
}
```

## 🧪 Testing the API

### Using OpenAPI Spec

1. Import `openapi.yaml` into Swagger Editor: https://editor.swagger.io/
2. Use "Try it out" feature to test endpoints
3. Generate client SDKs from the spec

### Using Postman

1. Import `openapi.yaml` into Postman
2. Set environment variables:
   - `baseUrl` - API base URL
   - `token` - JWT authentication token
3. Run collection

### Using cURL

```bash
# Health check
curl http://localhost:3000/healthz

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"phone": "+919876543210"}'

# Authenticated request
curl http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer <token>"
```

## 📈 Changelog

### Version 1.0.0 - 2025-10-28

**Initial Release**
- Authentication endpoints (register, login, OTP)
- User profile management
- Astrologer discovery and profiles
- Chat messaging system
- Voice/video calling integration
- Wallet and payments
- Horoscope endpoints
- Report generation

## 🔗 Related Documentation

- [Main Backend README](../../README.md)
- [Frontend API Integration Guide](../../../astrowisdom/docs/API_INTEGRATION.md)
- [Deployment Guide](../deployment/README.md)

## 📞 Support

For API contract questions or issues:
- Create an issue with label `api-contract`
- Contact backend team lead
- Discuss in #api-changes Slack channel

---

**Last Updated:** October 28, 2025
**API Version:** 1.0.0
**Maintainer:** AstroWisdom Backend Team
