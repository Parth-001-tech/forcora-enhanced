
from pydantic import BaseModel, Field, field_validator


class ReviewRequest(BaseModel):
    review: str = Field(
        min_length=1,
        max_length=5000,
        description="Customer review text to classify"
    )

    @field_validator("review")
    @classmethod
    def validate_review(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Review cannot be empty.")

        return value


class PredictionResponse(BaseModel):
    predicted_label: int
    predicted_category: str
    confidence: float
    class_scores: dict[str, float]


class SignupRequest(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=5, max_length=255)
    password: str = Field(min_length=8, max_length=128)

    @field_validator("name", "email")
    @classmethod
    def remove_extra_spaces(cls, value: str) -> str:
        return value.strip()

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if "@" not in value or "." not in value.split("@")[-1]:
            raise ValueError("Please enter a valid email address.")
        return value.lower()


class LoginRequest(BaseModel):
    email: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
