import os
import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional, List

app = FastAPI(
    title="IBF BU Blockchain Summit API",
    description="Backend service for Indian Blockchain Fraternity — Bennett University Summit 2026",
    version="1.0.0"
)

# Enable CORS for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registration schema
class RegistrationRequest(BaseModel):
    name: str
    email: str
    role: Optional[str] = "Student"
    university: Optional[str] = "Bennett University"
    track: Optional[str] = "General Summit"

# In-memory storage for registrations
REGISTRATIONS: List[dict] = []

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "IBF BU Blockchain Summit API",
        "edition": "MMXXVI",
        "dates": "April 6 — 11, 2026",
        "location": "Bennett University, Greater Noida"
    }

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "ibf-bu-backend"}

@app.get("/api/event")
def get_event_details():
    return {
        "club": "IBF BU",
        "clubLong": "Indian Blockchain Fraternity — Bennett University",
        "title": "The Blockchain Summit 2026",
        "edition": "Edition 04 · MMXXVI",
        "startDate": "April 6, 2026",
        "endDate": "April 11, 2026",
        "dateRange": "APRIL 6 — 11, 2026",
        "location": "Bennett University, Greater Noida",
        "tagline": "Six days. One campus. A convergence of builders, cryptographers, founders and students."
    }

@app.get("/api/speakers")
def get_speakers():
    return [
        {
            "id": 1,
            "name": "Harsh Vardhan Singh",
            "title": "Protocol Engineer & Keynote",
            "org": "IBF BU"
        },
        {
            "id": 2,
            "name": "Khushi Panwar",
            "title": "Ecosystem & Research Lead",
            "org": "Bennett University"
        },
        {
            "id": 3,
            "name": "Mohit Bhat",
            "title": "Smart Contract Architect",
            "org": "Glider Labs"
        },
        {
            "id": 4,
            "name": "Shubham Shakti",
            "title": "Zero-Knowledge Researcher",
            "org": "ZkVerify"
        }
    ]

@app.post("/api/register")
def register_attendee(req: RegistrationRequest):
    record = req.model_dump()
    REGISTRATIONS.append(record)
    return {
        "success": True,
        "message": f"Registration successful for {req.name}",
        "data": record
    }

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("server:app", host="0.0.0.0", port=port, reload=True)
