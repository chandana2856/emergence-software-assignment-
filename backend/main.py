from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
import models
import schemas
from services.ai_service import get_ai_response

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/chat", response_model=schemas.ChatResponse)
def chat(request: schemas.ChatRequest, db: Session = Depends(get_db)):
    ai_reply = get_ai_response(request.message)

    chat_entry = models.ChatHistory(
        user_message=request.message,
        ai_response=ai_reply
    )

    db.add(chat_entry)
    db.commit()
    db.refresh(chat_entry)

    return {"response": ai_reply}