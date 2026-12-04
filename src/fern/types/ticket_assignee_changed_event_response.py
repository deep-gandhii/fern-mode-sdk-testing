from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .ticket_event_visibility import TicketEventVisibility
from .ticket_event_requester_author_response import TicketEventRequesterAuthorResponse
from .ticket_event_ai_agent_author_response import TicketEventAiAgentAuthorResponse
from .ticket_event_human_agent_author_response import (
    TicketEventHumanAgentAuthorResponse,
)
from .ticket_ai_agent_assignee_response import TicketAiAgentAssigneeResponse
from .ticket_human_agent_assignee_response import TicketHumanAgentAssigneeResponse


# fernMode variant type for a shared-component member of TicketAssigneeChangedEventResponseAuthor
class TicketAssigneeChangedEventResponseAuthor_Requester(
    TicketEventRequesterAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketAssigneeChangedEventResponseAuthor
class TicketAssigneeChangedEventResponseAuthor_AiAgent(
    TicketEventAiAgentAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketAssigneeChangedEventResponseAuthor
class TicketAssigneeChangedEventResponseAuthor_HumanAgent(
    TicketEventHumanAgentAuthorResponse
):
    pass


# Union type for TicketAssigneeChangedEventResponseAuthor
# Pydantic will attempt to validate against each type in order
TicketAssigneeChangedEventResponseAuthor = Union[
    TicketEventRequesterAuthorResponse,
    TicketEventAiAgentAuthorResponse,
    TicketEventHumanAgentAuthorResponse,
]
# TypeAdapter for runtime validation of TicketAssigneeChangedEventResponseAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketAssigneeChangedEventResponseAuthor_adapter = TypeAdapter(
    TicketAssigneeChangedEventResponseAuthor
)


TicketAssigneeChangedEventResponseType = typing.Union[
    typing.Literal["assignee_changed"], typing.Any
]


# fernMode variant type for a shared-component member of TicketAssigneeChangedEventResponseBefore
class TicketAssigneeChangedEventResponseBefore_AiAgent(TicketAiAgentAssigneeResponse):
    pass


# fernMode variant type for a shared-component member of TicketAssigneeChangedEventResponseBefore
class TicketAssigneeChangedEventResponseBefore_HumanAgent(
    TicketHumanAgentAssigneeResponse
):
    pass


# Union type for TicketAssigneeChangedEventResponseBefore
# Pydantic will attempt to validate against each type in order
TicketAssigneeChangedEventResponseBefore = Union[
    TicketAiAgentAssigneeResponse, TicketHumanAgentAssigneeResponse
]
# TypeAdapter for runtime validation of TicketAssigneeChangedEventResponseBefore
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketAssigneeChangedEventResponseBefore_adapter = TypeAdapter(
    TicketAssigneeChangedEventResponseBefore
)


# fernMode variant type for a shared-component member of TicketAssigneeChangedEventResponseAfter
class TicketAssigneeChangedEventResponseAfter_AiAgent(TicketAiAgentAssigneeResponse):
    pass


# fernMode variant type for a shared-component member of TicketAssigneeChangedEventResponseAfter
class TicketAssigneeChangedEventResponseAfter_HumanAgent(
    TicketHumanAgentAssigneeResponse
):
    pass


# Union type for TicketAssigneeChangedEventResponseAfter
# Pydantic will attempt to validate against each type in order
TicketAssigneeChangedEventResponseAfter = Union[
    TicketAiAgentAssigneeResponse, TicketHumanAgentAssigneeResponse
]
# TypeAdapter for runtime validation of TicketAssigneeChangedEventResponseAfter
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketAssigneeChangedEventResponseAfter_adapter = TypeAdapter(
    TicketAssigneeChangedEventResponseAfter
)


class TicketAssigneeChangedEventResponse(BaseModel):
    """TicketAssigneeChangedEventResponse

    :param id: id
    :type id: str
    :param visibility: visibility
    :type visibility: TicketEventVisibility
    :param author: author
    :type author: TicketAssigneeChangedEventResponseAuthor
    :param created_at_unix_secs: created_at_unix_secs
    :type created_at_unix_secs: int
    :param type: type
    :type type: TicketAssigneeChangedEventResponseType
    :param before: before
    :type before: TicketAssigneeChangedEventResponseBefore
    :param after: after
    :type after: TicketAssigneeChangedEventResponseAfter
    """

    id: str
    visibility: TicketEventVisibility
    author: TicketAssigneeChangedEventResponseAuthor
    created_at_unix_secs: int
    type: TicketAssigneeChangedEventResponseType = Field(default="assignee_changed")
    before: Optional[TicketAssigneeChangedEventResponseBefore]
    after: Optional[TicketAssigneeChangedEventResponseAfter]
