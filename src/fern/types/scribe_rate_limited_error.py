from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeRateLimitedErrorMessageType = typing.Union[
    typing.Literal["rate_limited"], typing.Any
]


class ScribeRateLimitedError(BaseModel):
    """ScribeRateLimitedError

    :param message_type: message_type
    :type message_type: ScribeRateLimitedErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeRateLimitedErrorMessageType = Field(default="rate_limited")
    error: str
