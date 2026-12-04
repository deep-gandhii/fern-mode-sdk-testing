from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeInvalidRequestErrorMessageType = typing.Union[
    typing.Literal["invalid_request"], typing.Any
]


class ScribeInvalidRequestError(BaseModel):
    """ScribeInvalidRequestError

    :param message_type: message_type
    :type message_type: ScribeInvalidRequestErrorMessageType
    :param error: error
    :type error: str
    """

    message_type: ScribeInvalidRequestErrorMessageType = Field(
        default="invalid_request"
    )
    error: str
