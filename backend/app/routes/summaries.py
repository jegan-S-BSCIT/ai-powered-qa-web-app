from fastapi import APIRouter, Depends
from ..utils.auth import get_current_user
from typing import Annotated

router = APIRouter(tags=["summaries"])

@router.get("/summaries/{file_id}")
def get_summary(file_id: str, current_user: Annotated[dict, Depends(get_current_user)]):
    return {"file_id": file_id, "summary": "Summary of the document will be displayed here."}