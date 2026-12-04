from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeQuotaExceededErrorMessageType = typing.Union[
    typing.Literal["quota_exceeded"], typing.Any
]


class ScribeQuotaExceededError(BaseModel):
    """ScribeQuotaExceededError

    :param message_type: message_type
    :type message_type: ScribeQuotaExceededErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeQuotaExceededErrorMessageType = Field(default="quota_exceeded")
    error: str
