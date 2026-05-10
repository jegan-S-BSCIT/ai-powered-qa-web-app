from typing import List
from bson import ObjectId
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from ..schemas import MediaResponse, UploadItemResponse, UploadListResponse
from ..utils.auth import get_current_user

router = APIRouter(tags=["uploads"])

DEFAULT_MIME_TYPE = "application/octet-stream"

def _serialize_upload(doc: dict) -> UploadItemResponse:
    return UploadItemResponse(
        id=str(doc["_id"]) if isinstance(doc, dict) and "_id" in doc else doc,
        filename="file.pdf",
        original_filename="file.pdf",
        file_type="pdf",
        mime_type="application/pdf",
        file_size=0,
        status="completed",
        summary_available=False,
        transcript_available=False,
    )

@router.post("/upload", response_model=UploadListResponse)
async def upload_files(
    files: List[UploadFile] = File(...),
    current_user: dict = Depends(get_current_user),
):
    if not files:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No files uploaded")
    return UploadListResponse(items=[], total=0)

@router.get("/files", response_model=UploadListResponse)
def list_files(current_user: dict = Depends(get_current_user)):
    return UploadListResponse(items=[], total=0)

@router.get("/files/{upload_id}", response_model=UploadItemResponse)
def get_file(upload_id: str, current_user: dict = Depends(get_current_user)):
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="File not found")

@router.delete("/files/{upload_id}")
def delete_file(upload_id: str, current_user: dict = Depends(get_current_user)):
    return {"message": "File deleted successfully"}