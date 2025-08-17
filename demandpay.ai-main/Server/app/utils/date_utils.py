from datetime import datetime

def days_until_due(duedate_str: str) -> int:
    due_date = datetime.strptime(duedate_str, "%d/%m/%Y").date()
    today = datetime.today().date()
    return (due_date - today).days
