# Automated Bill Reminder System

This project is an **automated bill reminder system** built with **FastAPI**, **AWS SES** (for email), **AWS SNS** (for SMS), and **OpenAI** (for generating polite email templates).

The system:
- Calls an API daily to fetch bill expiry details.
- Sends reminders:
  - **5 days before expiry** → Polite reminder email.
  - **3 days before expiry** → Urgent email + SMS.
  - **On expiry day** → Final reminder with consultation call link.

---

## ⚙️ Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/bill-reminder.git
cd server
```
