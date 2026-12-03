from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeTranscriberErrorMessageType = typing.Union[
    typing.Literal["transcriber_error"], typing.Any
]


class ScribeTranscriberError(BaseModel):
    """ScribeTranscriberError

    :param message_type: message_type
    :type message_type: ScribeTranscriberErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeTranscriberErrorMessageType = Field(default="transcriber_error")
    error: str
