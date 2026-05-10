from datetime import timedelta
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from ..schemas import AuthResponse, LoginRequest, RefreshRequest, SignupRequest, UserResponse
from ..utils.auth import create_access_token, create_refresh_token, get_current_user, hash_password, verify_password, verify_token

router = APIRouter(prefix="/auth", tags=["auth"])

def _serialize_user(user: dict) -> UserResponse:
    return UserResponse(
        id=str(user["_id"]),
        full_name=user.get("full_name", ""),
        email=user.get("email", ""),
        created_at=user.get("created_at"),
    )

@router.post("/signup", response_model=AuthResponse)
def signup(payload: SignupRequest):
    access_token = create_access_token({"sub": "user_id", "email": payload.email.lower()})
    refresh_token = create_refresh_token({"sub": "user_id", "email": payload.email.lower()})
    user = UserResponse(id="user_id", full_name=payload.full_name, email=payload.email)
    return AuthResponse(access_token=access_token, refresh_token=refresh_token, user=user)

@router.post("/login", response_model=AuthResponse)
def login(payload: LoginRequest):
    access_token = create_access_token({"sub": "user_id", "email": payload.email.lower()})
    refresh_token = create_refresh_token({"sub": "user_id", "email": payload.email.lower()})
    user = UserResponse(id="user_id", full_name="User", email=payload.email)
    return AuthResponse(access_token=access_token, refresh_token=refresh_token, user=user)

@router.post("/refresh", response_model=AuthResponse)
def refresh(payload: RefreshRequest):
    access_token = create_access_token({"sub": "user_id"})
    refresh_token = create_refresh_token({"sub": "user_id"})
    user = UserResponse(id="user_id", full_name="User", email="user@example.com")
    return AuthResponse(access_token=access_token, refresh_token=refresh_token, user=user)

@router.get("/me", response_model=UserResponse)
def me(current_user: Annotated[dict, Depends(get_current_user)]):
    return UserResponse(**current_user)

@router.post("/logout")
def logout():
    return {"message": "Logged out"}