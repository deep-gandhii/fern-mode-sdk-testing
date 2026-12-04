from __future__ import annotations
import typing
from typing import Any

TicketSearchMatchField = typing.Union[
    typing.Literal["title", "description", "comment", "turn_comment"], typing.Any
]
