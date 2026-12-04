from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

ScribeWarningMessageType = typing.Union[typing.Literal["warning"], typing.Any]


class ScribeWarning(BaseModel):
    """ScribeWarning

    :param message_type: message_type, defaults to None
    :type message_type: ScribeWarningMessageType, optional
    :param warning: warning
    :type warning: str
    """

    message_type: Optional[ScribeWarningMessageType] = Field(default=None)
    warning: str
