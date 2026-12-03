from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeResourceExhaustedErrorMessageType = typing.Union[
    typing.Literal["resource_exhausted"], typing.Any
]


class ScribeResourceExhaustedError(BaseModel):
    """ScribeResourceExhaustedError

    :param message_type: message_type
    :type message_type: ScribeResourceExhaustedErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeResourceExhaustedErrorMessageType = Field(
        default="resource_exhausted"
    )
    error: str
