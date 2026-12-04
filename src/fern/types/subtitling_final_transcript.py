from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

SubtitlingFinalTranscriptMessageType = typing.Union[
    typing.Literal["final_transcript"], typing.Any
]


class SubtitlingFinalTranscript(BaseModel):
    """SubtitlingFinalTranscript

    :param message_type: message_type
    :type message_type: SubtitlingFinalTranscriptMessageType
    :param text: text
    :type text: str
    """

    message_type: SubtitlingFinalTranscriptMessageType = Field(
        default="final_transcript"
    )
    text: str
