from __future__ import annotations
import typing
from typing import Any

AgentConversationTicketStatus = typing.Union[
    typing.Literal["open", "in_progress", "resolved", "cancelled", "merged"], typing.Any
]
