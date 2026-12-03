from __future__ import annotations
from typing import Union
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .ticket_priority import TicketPriority
from .ticket_subscriber_request import TicketSubscriberRequest
from .ticket_requester_by_user_id_request import TicketRequesterByUserIdRequest
from .ticket_requester_by_email_request import TicketRequesterByEmailRequest
from .ticket_requester_by_slack_request import TicketRequesterBySlackRequest
from .ticket_requester_author_request import TicketRequesterAuthorRequest
from .ticket_human_agent_author_request import TicketHumanAgentAuthorRequest
from .ticket_ai_agent_assignee_request import TicketAiAgentAssigneeRequest
from .ticket_human_agent_assignee_request import TicketHumanAgentAssigneeRequest


# fernMode variant type for a shared-component member of CreateTicketRequestRequester
class CreateTicketRequestRequester_UserId(TicketRequesterByUserIdRequest):
    pass


# fernMode variant type for a shared-component member of CreateTicketRequestRequester
class CreateTicketRequestRequester_Email(TicketRequesterByEmailRequest):
    pass


# fernMode variant type for a shared-component member of CreateTicketRequestRequester
class CreateTicketRequestRequester_Slack(TicketRequesterBySlackRequest):
    pass


# Union type for CreateTicketRequestRequester
# Pydantic will attempt to validate against each type in order
CreateTicketRequestRequester = Union[
    TicketRequesterByUserIdRequest,
    TicketRequesterByEmailRequest,
    TicketRequesterBySlackRequest,
]
# TypeAdapter for runtime validation of CreateTicketRequestRequester
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

CreateTicketRequestRequester_adapter = TypeAdapter(CreateTicketRequestRequester)


# fernMode variant type for a shared-component member of CreateTicketRequestAuthor
class CreateTicketRequestAuthor_Requester(TicketRequesterAuthorRequest):
    pass


# fernMode variant type for a shared-component member of CreateTicketRequestAuthor
class CreateTicketRequestAuthor_HumanAgent(TicketHumanAgentAuthorRequest):
    pass


# Union type for CreateTicketRequestAuthor
# Pydantic will attempt to validate against each type in order
CreateTicketRequestAuthor = Union[
    TicketRequesterAuthorRequest, TicketHumanAgentAuthorRequest
]
# TypeAdapter for runtime validation of CreateTicketRequestAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

CreateTicketRequestAuthor_adapter = TypeAdapter(CreateTicketRequestAuthor)


# fernMode variant type for a shared-component member of CreateTicketRequestAssignee
class CreateTicketRequestAssignee_AiAgent(TicketAiAgentAssigneeRequest):
    pass


# fernMode variant type for a shared-component member of CreateTicketRequestAssignee
class CreateTicketRequestAssignee_HumanAgent(TicketHumanAgentAssigneeRequest):
    pass


# Union type for CreateTicketRequestAssignee
# Pydantic will attempt to validate against each type in order
CreateTicketRequestAssignee = Union[
    TicketAiAgentAssigneeRequest, TicketHumanAgentAssigneeRequest
]
# TypeAdapter for runtime validation of CreateTicketRequestAssignee
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

CreateTicketRequestAssignee_adapter = TypeAdapter(CreateTicketRequestAssignee)


# fernMode variant type for a shared-component member of CreateTicketRequestSecondaryAssignee
class CreateTicketRequestSecondaryAssignee_AiAgent(TicketAiAgentAssigneeRequest):
    pass


# fernMode variant type for a shared-component member of CreateTicketRequestSecondaryAssignee
class CreateTicketRequestSecondaryAssignee_HumanAgent(TicketHumanAgentAssigneeRequest):
    pass


# Union type for CreateTicketRequestSecondaryAssignee
# Pydantic will attempt to validate against each type in order
CreateTicketRequestSecondaryAssignee = Union[
    TicketAiAgentAssigneeRequest, TicketHumanAgentAssigneeRequest
]
# TypeAdapter for runtime validation of CreateTicketRequestSecondaryAssignee
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

CreateTicketRequestSecondaryAssignee_adapter = TypeAdapter(
    CreateTicketRequestSecondaryAssignee
)


class CreateTicketRequest(BaseModel):
    """CreateTicketRequest

    :param requester: requester
    :type requester: CreateTicketRequestRequester
    :param author: author
    :type author: CreateTicketRequestAuthor
    :param subject: subject
    :type subject: str
    :param description: description, defaults to None
    :type description: str, optional
    :param priority: priority, defaults to None
    :type priority: TicketPriority, optional
    :param deadline_at_unix_secs: deadline_at_unix_secs, defaults to None
    :type deadline_at_unix_secs: int, optional
    :param tag_ids: tag_ids, defaults to None
    :type tag_ids: List[str], optional
    :param assignee: assignee, defaults to None
    :type assignee: CreateTicketRequestAssignee, optional
    :param secondary_assignee: secondary_assignee, defaults to None
    :type secondary_assignee: CreateTicketRequestSecondaryAssignee, optional
    :param subscribers: subscribers, defaults to None
    :type subscribers: List[TicketSubscriberRequest], optional
    """

    requester: CreateTicketRequestRequester
    author: CreateTicketRequestAuthor
    subject: str
    description: Optional[str] = Field(default=None)
    priority: Optional[TicketPriority] = Field(default=None)
    deadline_at_unix_secs: Optional[int] = Field(default=None)
    tag_ids: Optional[List[str]] = Field(default=None)
    assignee: Optional[CreateTicketRequestAssignee] = Field(default=None)
    secondary_assignee: Optional[CreateTicketRequestSecondaryAssignee] = Field(
        default=None
    )
    subscribers: Optional[List[TicketSubscriberRequest]] = Field(default=None)
