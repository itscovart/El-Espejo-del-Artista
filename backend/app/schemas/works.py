from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field
from typing import TypedDict


class AnalizeImage(BaseModel):
    user_id: int
    work_title: str = Field(default="Obra", max_length=120)
    data_url: str


class ResultImageResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    artwork: dict[str, str | datetime]
    status: str
    metrics: list[int]
    palette: list[dict[str, str]]
    critique: str
    exercise: dict[str, str]

class UserID(BaseModel):
    user_id: int

class GalleryWorkResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    work_id: int
    title: str
    image_url: str
    date: datetime

class ProgressResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    work_registered: int
    analisis_registered: int
    total_exercises: int
    exercises_complete: int
    # date -> str, label -> str, metrics -> list[int]
    history: list[dict[str, str | list[int]]]
    # 6 last works, work_id -> int, title -> str, date -> str, image_url -> str
    works: list[dict[str, str]]

class ExercisesResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    to_do: int
    in_progress: int
    completed: int
    # title -> str, description -> str, status -> str
    exercises: list[dict[str, str]]
