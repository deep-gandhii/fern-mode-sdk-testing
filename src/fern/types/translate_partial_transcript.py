from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

TranslatePartialTranscriptMessageType = typing.Union[
    typing.Literal["partial_transcript"], typing.Any
]


class TranslatePartialTranscript(BaseModel):
    """TranslatePartialTranscript

    :param message_type: message_type
    :type message_type: TranslatePartialTranscriptMessageType
    :param text: text
    :type text: str
    """

    message_type: TranslatePartialTranscriptMessageType = Field(
        default="partial_transcript"
    )
    text: str
