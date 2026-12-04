from __future__ import annotations
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Union
from .utils.base_model import BaseModel
from .agent_conversation_ticket_status import AgentConversationTicketStatus
from .agent_conversation_ticket_priority import AgentConversationTicketPriority


class PatchAgentConversationTicketRequestModel(BaseModel):
    """PatchAgentConversationTicketRequestModel

    :param title: If provided, updates the agent issue's title. Omit to leave unchanged., defaults to None
    :type title: str, optional
    :param qa_comment: If provided, updates the agent issue's description. Omit to leave unchanged., defaults to None
    :type qa_comment: str, optional
    :param status: If provided, updates the agent issue's status. Omit to leave unchanged., defaults to None
    :type status: AgentConversationTicketStatus, optional
    :param assignee_user_id: If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged., defaults to None
    :type assignee_user_id: str, optional
    :param priority: If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged., defaults to None
    :type priority: AgentConversationTicketPriority, optional
    """

    title: Optional[str] = Field(
        default=None,
        description="If provided, updates the agent issue's title. Omit to leave unchanged.",
    )
    qa_comment: Optional[str] = Field(
        default=None,
        description="If provided, updates the agent issue's description. Omit to leave unchanged.",
    )
    status: Optional[AgentConversationTicketStatus] = Field(
        default=None,
        description="If provided, updates the agent issue's status. Omit to leave unchanged.",
    )
    assignee_user_id: Optional[str] = Field(
        default=None,
        description="If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged.",
    )
    priority: Optional[AgentConversationTicketPriority] = Field(
        default=None,
        description="If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged.",
    )
