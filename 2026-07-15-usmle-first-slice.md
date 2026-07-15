import os
from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    provider: str = "google-gemini"
    question_model: str = "gemini-3.5-flash"
    tutor_model: str = "gemini-3.5-flash"

    @property
    def gemini_configured(self) -> bool:
        return bool(os.getenv("GEMINI_API_KEY", "").strip())


settings = Settings()
