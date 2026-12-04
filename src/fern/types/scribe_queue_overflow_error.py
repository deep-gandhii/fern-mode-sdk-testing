from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeQueueOverflowErrorMessageType = typing.Union[
    typing.Literal["queue_overflow"], typing.Any
]


class ScribeQueueOverflowError(BaseModel):
    """ScribeQueueOverflowError

    :param message_type: message_type
    :type message_type: ScribeQueueOverflowErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeQueueOverflowErrorMessageType = Field(default="queue_overflow")
    error: str
