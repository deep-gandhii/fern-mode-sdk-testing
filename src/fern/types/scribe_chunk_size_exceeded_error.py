from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeChunkSizeExceededErrorMessageType = typing.Union[
    typing.Literal["chunk_size_exceeded"], typing.Any
]


class ScribeChunkSizeExceededError(BaseModel):
    """ScribeChunkSizeExceededError

    :param message_type: message_type
    :type message_type: ScribeChunkSizeExceededErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeChunkSizeExceededErrorMessageType = Field(
        default="chunk_size_exceeded"
    )
    error: str
