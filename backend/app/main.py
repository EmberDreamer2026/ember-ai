from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.providers.mock import mock_provider

app = FastAPI(
    title="Ember AI",
    description="An open-source AI Agent workspace.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"


@app.get("/")
async def root():
    return {
        "name": "Ember AI",
        "version": "0.1.0",
        "message": "Hello, Ember AI!",
    }


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/chat")
async def chat(request: ChatRequest):
    reply = mock_provider.generate_reply(
        request.message,
        session_id=request.session_id,
    )
    return {"reply": reply}
