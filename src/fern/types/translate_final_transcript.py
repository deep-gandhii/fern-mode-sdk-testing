from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

TranslateFinalTranscriptMessageType = typing.Union[
    typing.Literal["final_transcript"], typing.Any
]


class TranslateFinalTranscript(BaseModel):
    """TranslateFinalTranscript

    :param message_type: message_type
    :type message_type: TranslateFinalTranscriptMessageType
    :param text: text
    :type text: str
    """

    message_type: TranslateFinalTranscriptMessageType = Field(
        default="final_transcript"
    )
    text: str
