# AyurSutra — API Design

## Base URL
`http://localhost:8080/api`

## Common Response Format

### Success
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Paginated Success
```json
{
  "success": true,
  "data": {
    "content": [ ... ],
    "page": 0,
    "size": 20,
    "totalElements": 100,
    "totalPages": 5
  }
}
```

### Error
```json
{
  "success": false,
  "message": "Error description",
  "errors": { "field": "Validation message" },
  "timestamp": "2025-01-01T00:00:00"
}
```

## Standard HTTP Status Codes
| Code | Usage |
|------|-------|
| 200 | Success |
| 201 | Created |
| 400 | Validation error |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not found |
| 409 | Conflict (duplicate, scheduling conflict) |
| 500 | Internal server error |

---

## Endpoints

### Health Check
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/health` | No | Health check |

### Authentication (Phase 2)
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/login` | No | Login, returns JWT |
| POST | `/api/auth/logout` | Yes | Invalidate token |
| GET | `/api/auth/me` | Yes | Current user info |

### Patients
| Method | Path | Auth | Roles | Description |
|--------|------|------|-------|-------------|
| GET | `/api/patients` | Yes | ADMIN, RECEPTIONIST, PHYSICIAN | List patients (paginated) |
| GET | `/api/patients/{id}` | Yes | ADMIN, RECEPTIONIST, PHYSICIAN | Get patient by ID |
| GET | `/api/patients/search?q={query}` | Yes | ADMIN, RECEPTIONIST, PHYSICIAN | Search by name or patient ID |
| POST | `/api/patients` | Yes | ADMIN, RECEPTIONIST | Create patient |
| PUT | `/api/patients/{id}` | Yes | ADMIN, RECEPTIONIST | Update patient |
| DELETE | `/api/patients/{id}` | Yes | ADMIN | Soft-delete patient |

#### Create Patient Request Body
```json
{
  "firstName": "string (required, 1-50 chars)",
  "lastName": "string (required, 1-50 chars)",
  "dateOfBirth": "YYYY-MM-DD (required)",
  "gender": "MALE|FEMALE|OTHER (required)",
  "phone": "string (required, 10-15 digits)",
  "email": "string (optional, valid email)",
  "address": "string (optional)",
  "emergencyContactName": "string (optional)",
  "emergencyContactPhone": "string (optional)",
  "bloodGroup": "string (optional)",
  "medicalHistory": "string (optional)",
  "allergies": "string (optional)"
}
```

#### Patient Response
```json
{
  "id": 1,
  "patientId": "AYS-00001",
  "firstName": "...",
  "lastName": "...",
  "dateOfBirth": "1990-01-15",
  "gender": "MALE",
  "phone": "9876543210",
  "email": "...",
  "address": "...",
  "emergencyContactName": "...",
  "emergencyContactPhone": "...",
  "bloodGroup": "B+",
  "medicalHistory": "...",
  "allergies": "...",
  "createdAt": "2025-01-01T00:00:00",
  "updatedAt": "2025-01-01T00:00:00"
}
```

### Assessments (Phase 3)
| Method | Path | Roles | Description |
|--------|------|-------|-------------|
| GET | `/api/assessments?patientId={id}` | PHYSICIAN | List assessments for patient |
| GET | `/api/assessments/{id}` | PHYSICIAN | Get assessment |
| POST | `/api/assessments` | PHYSICIAN | Create assessment |
| PUT | `/api/assessments/{id}` | PHYSICIAN | Update assessment |

### Treatment Plans (Phase 3)
| Method | Path | Roles | Description |
|--------|------|-------|-------------|
| GET | `/api/treatment-plans?patientId={id}` | PHYSICIAN | List plans for patient |
| GET | `/api/treatment-plans/{id}` | PHYSICIAN | Get plan with therapies |
| POST | `/api/treatment-plans` | PHYSICIAN | Create draft plan |
| PUT | `/api/treatment-plans/{id}` | PHYSICIAN | Update plan |
| PATCH | `/api/treatment-plans/{id}/status` | PHYSICIAN | Change plan status |

### Therapy Sessions (Phase 3)
| Method | Path | Roles | Description |
|--------|------|-------|-------------|
| GET | `/api/sessions?date={date}&therapistId={id}` | All | List sessions |
| POST | `/api/sessions` | ADMIN, RECEPTIONIST, PHYSICIAN | Schedule session |
| PUT | `/api/sessions/{id}` | ADMIN, RECEPTIONIST | Reschedule |
| PATCH | `/api/sessions/{id}/status` | All | Update session status |

### Therapists (Phase 3)
| Method | Path | Roles | Description |
|--------|------|-------|-------------|
| GET | `/api/therapists` | ADMIN | List therapists |
| GET | `/api/therapists/{id}` | ADMIN | Get therapist |
| POST | `/api/therapists` | ADMIN | Create therapist |
| PUT | `/api/therapists/{id}` | ADMIN | Update therapist |
| GET | `/api/therapists/{id}/sessions` | ADMIN, THERAPIST | Therapist's sessions |

### Medicines (Phase 4)
| Method | Path | Roles | Description |
|--------|------|-------|-------------|
| GET | `/api/medicines` | ADMIN | List medicines |
| POST | `/api/medicines` | ADMIN | Add medicine |
| PUT | `/api/medicines/{id}` | ADMIN | Update medicine |
| POST | `/api/medicines/{id}/transactions` | ADMIN | Record stock change |
| GET | `/api/medicines/low-stock` | ADMIN | Low stock alerts |
| GET | `/api/medicines/expiring` | ADMIN | Expiry warnings |

### Follow-ups (Phase 4)
| Method | Path | Roles | Description |
|--------|------|-------|-------------|
| GET | `/api/follow-ups?status={status}` | PHYSICIAN, RECEPTIONIST | List follow-ups |
| POST | `/api/follow-ups` | PHYSICIAN | Create follow-up |
| PUT | `/api/follow-ups/{id}` | PHYSICIAN | Update follow-up |
| PATCH | `/api/follow-ups/{id}/complete` | PHYSICIAN | Complete follow-up |

### Dashboard (Phase 4)
| Method | Path | Roles | Description |
|--------|------|-------|-------------|
| GET | `/api/dashboard/summary` | All | Summary statistics |
| GET | `/api/dashboard/recent-activity` | All | Recent activity feed |
| GET | `/api/dashboard/upcoming` | All | Upcoming appointments |

## Validation Rules
- All string fields trimmed of whitespace
- Phone: 10-15 digits
- Email: valid format when provided
- Dates: ISO 8601 (YYYY-MM-DD)
- Required fields return 400 with field-level errors
- IDs validated as positive integers
- Enums validated against allowed values

## Error Handling
- Global `@RestControllerAdvice` for consistent error responses
- `MethodArgumentNotValidException` → 400 with field errors
- `EntityNotFoundException` → 404
- `DuplicateResourceException` → 409
- `AccessDeniedException` → 403
- Unhandled exceptions → 500 with generic message (no stack traces)
