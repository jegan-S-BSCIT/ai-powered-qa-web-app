from fastapi import APIRouter, Depends
from ..utils.auth import get_current_user
from typing import Annotated

router = APIRouter(tags=["transcripts"])

@router.get("/transcripts/{file_id}")
def get_transcript(file_id: str, current_user: Annotated[dict, Depends(get_current_user)]):
    return {"file_id": file_id, "transcript": "Transcript of the audio/video will be displayed here."}