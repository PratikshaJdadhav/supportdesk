# Day 19 – Manual API Testing Using Postman

**Project:** SupportDesk  
**Branch:** `feat/day19-api-testing`  
**Date:** 1 December 2026

## 1. Objective
Perform manual API testing using Postman and validate authentication, users, tickets and comments APIs.

## 2. Work Completed
- Created and organized Postman requests.
- Tested Admin and Customer authentication.
- Tested Admin and Customer ticket access.
- Tested customer and admin authorization.
- Tested positive and negative scenarios.
- Checked HTTP status codes and API response messages.

## 3. API Details
- Login: `POST /api/auth/login`
- Get Customers: `GET /api/users/customers`
- Get All Tickets: `GET /api/tickets`
- Create Ticket: `POST /api/tickets`
- Get Ticket Comments: `GET /api/tickets/:id/comments`
- Add Comment: `POST /api/tickets/:id/comments`

## 4. Important Observations
- Login with invalid credentials returned 401 Unauthorized.
- Get Customers without a token returned 401 Unauthorized.
- Customer access to the Admin-only Customers API returned 403 Forbidden.
- Admin access to Customers API returned 200 OK.
- Admin and Customer ticket listing returned 200 OK.
- A missing-title ticket request returned 200 OK during testing; validation behavior needs further verification.
- Some saved Postman request YAML files contain empty URLs and incorrect HTTP methods. These need correction.

## 5. Pending Work
- Verify and correct incomplete Postman requests.
- Complete and verify at least 25 unique test cases.
- Export the Postman Collection and Environment.
- Capture test execution screenshots.
- Finalize test results and bug report.

## 6. Overall Status
Manual API testing is in progress. Admin and Customer authentication, authorization and ticket APIs have been tested. Remaining cases and documentation artifacts need verification.
