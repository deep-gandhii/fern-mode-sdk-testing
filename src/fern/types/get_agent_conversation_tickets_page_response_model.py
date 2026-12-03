from __future__ import annotations
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Union
from .utils.base_model import BaseModel
from .agent_conversation_ticket_response_model import (
    AgentConversationTicketResponseModel,
)


class GetAgentConversationTicketsPageResponseModel(BaseModel):
    """GetAgentConversationTicketsPageResponseModel

    :param agent_conversation_tickets: agent_conversation_tickets
    :type agent_conversation_tickets: List[AgentConversationTicketResponseModel]
    :param next_cursor: next_cursor, defaults to None
    :type next_cursor: str, optional
    :param has_more: has_more
    :type has_more: bool
    """

    agent_conversation_tickets: List[AgentConversationTicketResponseModel]
    next_cursor: Optional[str] = Field(default=None)
    has_more: bool
