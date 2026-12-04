from __future__ import annotations
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel


class UpdateKeyterms(BaseModel):
    """UpdateKeyterms

    :param message_type: message_type, defaults to None
    :type message_type: str, optional
    :param keyterms: keyterms
    :type keyterms: List[str]
    """

    message_type: Optional[str] = Field(default=None)
    keyterms: List[str]
