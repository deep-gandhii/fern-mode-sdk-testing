from __future__ import annotations
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel
from .agent_conversation_ticket_priority import AgentConversationTicketPriority


class TicketPriorityChangeResponseModel(BaseModel):
    """TicketPriorityChangeResponseModel

    :param priority: priority
    :type priority: AgentConversationTicketPriority
    :param changed_by_user_id: changed_by_user_id
    :type changed_by_user_id: str
    :param changed_at_unix_secs: changed_at_unix_secs
    :type changed_at_unix_secs: int
    """

    priority: AgentConversationTicketPriority
    changed_by_user_id: str
    changed_at_unix_secs: int
