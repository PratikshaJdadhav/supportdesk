# supportdesk
SupportDesk monorepo for API, web, mobile and supporting tools

## n8n Ticket Notification Automation

See [n8n setup, webhook configuration, and test results](automation/n8n/README.md).

- Local n8n URL: http://localhost:5678
- Webhook path: `supportdesk-ticket`
- Authentication: Header Auth (`X-Webhook-Token`)
- Notification mock status: `PENDING`
### Task 5 – Daily Digest Automation

**Workflow:** `[SD] 02 Daily digest`

**Workflow Nodes:**
1. Schedule Trigger
2. HTTP Request
3. Split Out
4. Filter
5. Aggregate
6. Code in JavaScript
7. Google Sheets – Append Row
8. Gmail – Send Message

**Implementation:**
- Daily schedule configured for 09:00 Asia/Kolkata.
- SupportDesk ticket API integrated.
- Ticket data split and filtered.
- Aggregate node configured.
- JavaScript used for report processing.
- Report data appended to Google Sheets.
- Gmail node configured to send the report.
- Workflow executed successfully.
- Workflow published.
- Workflow JSON exported.

**Execution Evidence:**
- All workflow nodes displayed successful execution.
- Google Sheets append operation executed.
- Gmail node executed successfully.

**Status:** Daily Digest workflow setup completed.
## Day 26 — EOD Report

**Name:** Pratiksha Jadhav

**Tasks completed:**
- Daily Digest workflow configured.
- API integration completed.
- Ticket data processing configured.
- Google Sheets and Gmail nodes configured.
- SQL comparison queries executed.

**Workflow status:** Published and execution tested.

**KPIs generated:** Status counts, priority counts and oldest open ticket.

**SQL verification result:** SQL queries executed; KPI reconciliation pending.

**Google Sheets/email status:** Google Sheets append executed; Gmail node executed.

**Test scenarios passed:** Workflow execution tested.

**Challenges/blockers:** API and SQL data mismatch.

**Pending tasks:** KPI reconciliation, duplicate-run verification and six test scenarios.

**GitHub PR link:** Pending.

**Completion percentage:** Workflow setup completed; final acceptance verification pending.