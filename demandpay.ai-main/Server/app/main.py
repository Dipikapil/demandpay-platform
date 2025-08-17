from fastapi import FastAPI
from app.scheduler import start_scheduler
import threading

app = FastAPI()

@app.get("/")
def root():
    return {"message": "Bill Reminder Service Running"}

@app.on_event("startup")
def startup_event():
    print("🚀 Scheduler starting...", flush=True)
    threading.Thread(target=start_scheduler, daemon=True).start()
