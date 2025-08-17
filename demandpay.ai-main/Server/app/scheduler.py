import schedule
import time
from app.services.bill_service import get_expiring_bills
from app.services.email_service import send_email
from app.services.sms_service import send_sms
from app.services.template_service import generate_email_template
from app.utils.date_utils import days_until_due


def process_bills():
    print("🔄 Checking bills...")
    bills = get_expiring_bills()

    for bill in bills:
        days = days_until_due(bill["duedate"])

        if days in [5, 3, 0]:
            email_body = generate_email_template(days, bill.get("name", "Customer"))
            subject = "Bill Payment Reminder"

            send_email(bill["email"], subject, email_body)

            if days == 3:
                send_sms(bill["phone"], f"Your bill is due in {days} days. Please make the payment soon.")
            elif days == 0:
                send_sms(bill["phone"], "Your bill is due today. Please make the payment immediately.")


def start_scheduler():
    # For Production, you might want to run it at a specific time daily
    # schedule.every().day.at("09:00").do(process_bills)


    #For testing purposes, we will run it every 10 seconds
    schedule.every(10).seconds.do(process_bills)  # Run every 10 seconds for testing

    while True:
        schedule.run_pending()
        time.sleep(60)
