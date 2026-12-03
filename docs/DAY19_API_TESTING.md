# Day 19 – Manual API Testing Using Postman

**Project:** SupportDesk  
**Branch:** `feat/day19-api-testing`  
**Date:** 1 December 2026

## 1. Objective

To perform manual API testing using Postman and validate Authentication, Users, Tickets, and Comments APIs.

## 2. Work Completed

- Created and organized Postman API requests.
- Organized requests into Authentication, Users, Tickets, and Comments folders.
- Tested Admin and Customer authentication.
- Tested Admin and Customer ticket access.
- Tested customer and admin authorization.
- Performed positive and negative testing.
- Verified HTTP methods and HTTP status codes.
- Checked API response messages and error handling.
- Reviewed Postman request configurations.

## 3. API Endpoints

| Module | Method | Endpoint |
|---|---|---|
| Authentication | POST | /api/auth/login |
| Users | GET | /api/users/customers |
| Tickets | GET | /api/tickets |
| Tickets | POST | /api/tickets |
| Comments | GET | /api/tickets/:id/comments |
| Comments | POST | /api/tickets/:id/comments |

## 4. Testing Scenarios

### Authentication
- Valid Admin Login
- Valid Customer Login
- Invalid Email
- Invalid Password
- Missing Token

### Users
- Admin Access
- Customer Access
- Unauthorized Access

### Tickets
- Get All Tickets
- Create Ticket
- Admin Ticket Access
- Customer Ticket Access
- Missing Required Fields
- Invalid Ticket ID

### Comments
- Get Ticket Comments
- Add Comment
- Unauthorized Comment Access
- Invalid Ticket ID

## 5. HTTP Status Codes

| Code | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

## 6. Test Observations

- Invalid credentials returned 401 Unauthorized.
- Missing token returned 401 Unauthorized.
- Customer access to the Admin-only Customers API returned 403 Forbidden.
- Admin access to Customers API returned 200 OK.
- Admin and Customer ticket listing returned 200 OK.
- Missing-title ticket request returned 200 OK and highlighted a validation issue for further investigation.
- Postman request configurations were reviewed for correct URLs and HTTP methods.

## 7. Testing Deliverables

- Postman Collection
- Organized API Request Folders
- Authentication Test Scenarios
- Users API Test Scenarios
- Tickets API Test Scenarios
- Comments API Test Scenarios
- Positive and Negative Test Scenarios
- HTTP Status Code Verification
- API Response Validation

## 8. Conclusion

Successfully performed manual API testing on the SupportDesk backend using Postman. Tested Authentication, Users, Tickets, and Comments APIs for Admin and Customer roles. Verified positive and negative scenarios, authorization behavior, HTTP status codes, and API responses.

**Overall Status: Manual API Testing Performed**