from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeInsufficientAudioActivityErrorMessageType = typing.Union[
    typing.Literal["insufficient_audio_activity"], typing.Any
]


class ScribeInsufficientAudioActivityError(BaseModel):
    """ScribeInsufficientAudioActivityError

    :param message_type: message_type
    :type message_type: ScribeInsufficientAudioActivityErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeInsufficientAudioActivityErrorMessageType = Field(
        default="insufficient_audio_activity"
    )
    error: str
