# SupportDesk n8n Ticket Notification Workflow

## Setup
1. Start the local n8n Docker container.
2. Open http://localhost:5678
3. Import the sanitized workflow JSON.
4. Configure Header Auth using the `X-Webhook-Token` header.
5. Keep webhook secrets private. Do not commit credentials.

## Webhook
- Test URL: http://localhost:5678/webhook-test/supportdesk-ticket
- Production URL: http://localhost:5678/webhook/supportdesk-ticket
- Method: POST

## Sample payload
{
  "ticketId": "TEST-105",
  "title": "Login issue",
  "priority": "P1"
}

## Test scenarios
- P1: Tested; HTTP 200 received.
- P2: Tested; HTTP 200 received.
- P3/P4: Tested; HTTP 200 received.
- Invalid payload: Empty ticketId returned HTTP 200; validation is pending.
- Downstream failure: Wrong URL returned HTTP 404; correct URL restored.

## Notification status
The mock notification endpoint returned `PENDING`. This confirms workflow execution, not actual message delivery.

## Troubleshooting
- Start the n8n container if localhost:5678 is unavailable.
- Execute the workflow when using the test webhook URL.
- Verify the webhook path and Header Auth credential.
- Check the HTTP Request node output for downstream errors.
