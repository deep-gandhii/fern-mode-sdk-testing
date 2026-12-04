from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeAuthErrorMessageType = typing.Union[typing.Literal["auth_error"], typing.Any]


class ScribeAuthError(BaseModel):
    """ScribeAuthError

    :param message_type: message_type
    :type message_type: ScribeAuthErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeAuthErrorMessageType = Field(default="auth_error")
    error: str
