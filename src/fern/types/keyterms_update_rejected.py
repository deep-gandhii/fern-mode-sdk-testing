from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel

KeytermsUpdateRejectedMessageType = typing.Union[
    typing.Literal["keyterms_update_rejected"], typing.Any
]

KeytermsUpdateRejectedReason = typing.Union[
    typing.Literal["too_many_terms", "too_many_characters", "invalid_keyterm"],
    typing.Any,
]


class KeytermsUpdateRejected(BaseModel):
    """KeytermsUpdateRejected

    :param message_type: message_type, defaults to None
    :type message_type: KeytermsUpdateRejectedMessageType, optional
    :param reason: reason
    :type reason: KeytermsUpdateRejectedReason
    :param detail: detail
    :type detail: str
    """

    message_type: Optional[KeytermsUpdateRejectedMessageType] = Field(default=None)
    reason: KeytermsUpdateRejectedReason
    detail: str
