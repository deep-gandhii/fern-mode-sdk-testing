from __future__ import annotations
from typing import Union
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .ticket_status import TicketStatus
from .ticket_priority import TicketPriority
from .ticket_subscriber_request import TicketSubscriberRequest
from .ticket_ai_agent_assignee_request import TicketAiAgentAssigneeRequest
from .ticket_human_agent_assignee_request import TicketHumanAgentAssigneeRequest


# fernMode variant type for a shared-component member of UpdateTicketRequestAssignee
class UpdateTicketRequestAssignee_AiAgent(TicketAiAgentAssigneeRequest):
    pass


# fernMode variant type for a shared-component member of UpdateTicketRequestAssignee
class UpdateTicketRequestAssignee_HumanAgent(TicketHumanAgentAssigneeRequest):
    pass


# Union type for UpdateTicketRequestAssignee
# Pydantic will attempt to validate against each type in order
UpdateTicketRequestAssignee = Union[
    TicketAiAgentAssigneeRequest, TicketHumanAgentAssigneeRequest
]
# TypeAdapter for runtime validation of UpdateTicketRequestAssignee
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

UpdateTicketRequestAssignee_adapter = TypeAdapter(UpdateTicketRequestAssignee)


# fernMode variant type for a shared-component member of UpdateTicketRequestSecondaryAssignee
class UpdateTicketRequestSecondaryAssignee_AiAgent(TicketAiAgentAssigneeRequest):
    pass


# fernMode variant type for a shared-component member of UpdateTicketRequestSecondaryAssignee
class UpdateTicketRequestSecondaryAssignee_HumanAgent(TicketHumanAgentAssigneeRequest):
    pass


# Union type for UpdateTicketRequestSecondaryAssignee
# Pydantic will attempt to validate against each type in order
UpdateTicketRequestSecondaryAssignee = Union[
    TicketAiAgentAssigneeRequest, TicketHumanAgentAssigneeRequest
]
# TypeAdapter for runtime validation of UpdateTicketRequestSecondaryAssignee
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

UpdateTicketRequestSecondaryAssignee_adapter = TypeAdapter(
    UpdateTicketRequestSecondaryAssignee
)


class UpdateTicketRequest(BaseModel):
    """UpdateTicketRequest

    :param subject: subject, defaults to None
    :type subject: str, optional
    :param status: status, defaults to None
    :type status: TicketStatus, optional
    :param priority: priority, defaults to None
    :type priority: TicketPriority, optional
    :param deadline_at_unix_secs: deadline_at_unix_secs, defaults to None
    :type deadline_at_unix_secs: int, optional
    :param tag_ids: tag_ids, defaults to None
    :type tag_ids: List[str], optional
    :param assignee: assignee, defaults to None
    :type assignee: UpdateTicketRequestAssignee, optional
    :param secondary_assignee: secondary_assignee, defaults to None
    :type secondary_assignee: UpdateTicketRequestSecondaryAssignee, optional
    :param subscribers: subscribers, defaults to None
    :type subscribers: List[TicketSubscriberRequest], optional
    """

    subject: Optional[str] = Field(default=None)
    status: Optional[TicketStatus] = Field(default=None)
    priority: Optional[TicketPriority] = Field(default=None)
    deadline_at_unix_secs: Optional[int] = Field(default=None)
    tag_ids: Optional[List[str]] = Field(default=None)
    assignee: Optional[UpdateTicketRequestAssignee] = Field(default=None)
    secondary_assignee: Optional[UpdateTicketRequestSecondaryAssignee] = Field(
        default=None
    )
    subscribers: Optional[List[TicketSubscriberRequest]] = Field(default=None)
