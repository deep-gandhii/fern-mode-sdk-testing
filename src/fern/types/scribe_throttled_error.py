from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeThrottledErrorMessageType = typing.Union[
    typing.Literal["commit_throttled"], typing.Any
]


class ScribeThrottledError(BaseModel):
    """ScribeThrottledError

    :param message_type: message_type
    :type message_type: ScribeThrottledErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeThrottledErrorMessageType = Field(default="commit_throttled")
    error: str
