from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

SubtitlingPartialTranscriptMessageType = typing.Union[
    typing.Literal["partial_transcript"], typing.Any
]


class SubtitlingPartialTranscript(BaseModel):
    """SubtitlingPartialTranscript

    :param message_type: message_type
    :type message_type: SubtitlingPartialTranscriptMessageType
    :param text: text
    :type text: str
    """

    message_type: SubtitlingPartialTranscriptMessageType = Field(
        default="partial_transcript"
    )
    text: str
