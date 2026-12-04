from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

KeytermsUpdatedMessageType = typing.Union[
    typing.Literal["keyterms_updated"], typing.Any
]


class KeytermsUpdated(BaseModel):
    """KeytermsUpdated

    :param message_type: message_type, defaults to None
    :type message_type: KeytermsUpdatedMessageType, optional
    :param keyterm_count: keyterm_count
    :type keyterm_count: int
    """

    message_type: Optional[KeytermsUpdatedMessageType] = Field(default=None)
    keyterm_count: int
