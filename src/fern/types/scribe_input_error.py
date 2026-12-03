from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeInputErrorMessageType = typing.Union[typing.Literal["input_error"], typing.Any]


class ScribeInputError(BaseModel):
    """ScribeInputError

    :param message_type: message_type
    :type message_type: ScribeInputErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeInputErrorMessageType = Field(default="input_error")
    error: str
