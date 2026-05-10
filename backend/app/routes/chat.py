from typing import Annotated, Optional
from bson import ObjectId
from fastapi import APIRouter, Depends, Query
from ..schemas import ChatResponse, ChatRequest
from ..utils.auth import get_current_user

router = APIRouter(tags=["chat"])

@router.post("/chat", response_model=ChatResponse)
def chat(payload: ChatRequest, current_user: Annotated[dict, Depends(get_current_user)]):
    return ChatResponse(
        answer="This is a response from the AI chatbot based on your uploaded files.",
        sources=[]
    )

@router.get("/chat/history")
def chat_history(
    current_user: Annotated[dict, Depends(get_current_user)],
    file_id: Optional[str] = Query(None),
):
    return {"file_id": file_id, "messages": []}