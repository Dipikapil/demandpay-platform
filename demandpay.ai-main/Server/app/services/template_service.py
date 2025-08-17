import openai
from app.config import OPENAI_API_KEY

openai.api_key = OPENAI_API_KEY

def generate_email_template(days_before: int, name: str) -> str:
    if days_before == 5:
        prompt = f"""
        Write a polite reminder email for {name} about their upcoming bill due in 5 days.
        Mention the due date and kindly ask them to ensure timely payment.
        Keep it warm and professional.
        """
    elif days_before == 3:
        prompt = f"""
        Write a slightly urgent but polite reminder email for {name} about their bill due in 3 days.
        Encourage them to make the payment soon to avoid service interruptions.
        """
    elif days_before == 0:
        prompt = f"""
        Write an urgent email for {name} whose bill is due today.
        Include a consultation call link: https://meet.example.com/bill-support
        Be polite but firm.
        """
    else:
        return ""

    response = openai.ChatCompletion.create(
        model="gpt-4o-mini",
        messages=[{"role": "system", "content": "You are a helpful email assistant."},
                  {"role": "user", "content": prompt}]
    )
    return response.choices[0].message["content"].strip()
