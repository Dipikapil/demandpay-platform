import requests
from app.config import BILL_API_URL

def get_expiring_bills():
    response = requests.get(BILL_API_URL)
    return response.json()
