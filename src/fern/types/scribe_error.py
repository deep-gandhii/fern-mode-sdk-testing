from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeErrorMessageType = typing.Union[typing.Literal["error"], typing.Any]


class ScribeError(BaseModel):
    """ScribeError

    :param message_type: message_type
    :type message_type: ScribeErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeErrorMessageType = Field(default="error")
    error: str
