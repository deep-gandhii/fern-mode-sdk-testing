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


# fernMode variant type for a shared-component member of TicketSecondaryAssigneeChangedEventResponseAuthor
class TicketSecondaryAssigneeChangedEventResponseAuthor_Requester(
    TicketEventRequesterAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketSecondaryAssigneeChangedEventResponseAuthor
class TicketSecondaryAssigneeChangedEventResponseAuthor_AiAgent(
    TicketEventAiAgentAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketSecondaryAssigneeChangedEventResponseAuthor
class TicketSecondaryAssigneeChangedEventResponseAuthor_HumanAgent(
    TicketEventHumanAgentAuthorResponse
):
    pass


# Union type for TicketSecondaryAssigneeChangedEventResponseAuthor
# Pydantic will attempt to validate against each type in order
TicketSecondaryAssigneeChangedEventResponseAuthor = Union[
    TicketEventRequesterAuthorResponse,
    TicketEventAiAgentAuthorResponse,
    TicketEventHumanAgentAuthorResponse,
]
# TypeAdapter for runtime validation of TicketSecondaryAssigneeChangedEventResponseAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketSecondaryAssigneeChangedEventResponseAuthor_adapter = TypeAdapter(
    TicketSecondaryAssigneeChangedEventResponseAuthor
)


TicketSecondaryAssigneeChangedEventResponseType = typing.Union[
    typing.Literal["secondary_assignee_changed"], typing.Any
]


# fernMode variant type for a shared-component member of TicketSecondaryAssigneeChangedEventResponseBefore
class TicketSecondaryAssigneeChangedEventResponseBefore_AiAgent(
    TicketAiAgentAssigneeResponse
):
    pass


# fernMode variant type for a shared-component member of TicketSecondaryAssigneeChangedEventResponseBefore
class TicketSecondaryAssigneeChangedEventResponseBefore_HumanAgent(
    TicketHumanAgentAssigneeResponse
):
    pass


# Union type for TicketSecondaryAssigneeChangedEventResponseBefore
# Pydantic will attempt to validate against each type in order
TicketSecondaryAssigneeChangedEventResponseBefore = Union[
    TicketAiAgentAssigneeResponse, TicketHumanAgentAssigneeResponse
]
# TypeAdapter for runtime validation of TicketSecondaryAssigneeChangedEventResponseBefore
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketSecondaryAssigneeChangedEventResponseBefore_adapter = TypeAdapter(
    TicketSecondaryAssigneeChangedEventResponseBefore
)


# fernMode variant type for a shared-component member of TicketSecondaryAssigneeChangedEventResponseAfter
class TicketSecondaryAssigneeChangedEventResponseAfter_AiAgent(
    TicketAiAgentAssigneeResponse
):
    pass


# fernMode variant type for a shared-component member of TicketSecondaryAssigneeChangedEventResponseAfter
class TicketSecondaryAssigneeChangedEventResponseAfter_HumanAgent(
    TicketHumanAgentAssigneeResponse
):
    pass


# Union type for TicketSecondaryAssigneeChangedEventResponseAfter
# Pydantic will attempt to validate against each type in order
TicketSecondaryAssigneeChangedEventResponseAfter = Union[
    TicketAiAgentAssigneeResponse, TicketHumanAgentAssigneeResponse
]
# TypeAdapter for runtime validation of TicketSecondaryAssigneeChangedEventResponseAfter
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketSecondaryAssigneeChangedEventResponseAfter_adapter = TypeAdapter(
    TicketSecondaryAssigneeChangedEventResponseAfter
)


class TicketSecondaryAssigneeChangedEventResponse(BaseModel):
    """TicketSecondaryAssigneeChangedEventResponse

    :param id: id
    :type id: str
    :param visibility: visibility
    :type visibility: TicketEventVisibility
    :param author: author
    :type author: TicketSecondaryAssigneeChangedEventResponseAuthor
    :param created_at_unix_secs: created_at_unix_secs
    :type created_at_unix_secs: int
    :param type: type
    :type type: TicketSecondaryAssigneeChangedEventResponseType
    :param before: before
    :type before: TicketSecondaryAssigneeChangedEventResponseBefore
    :param after: after
    :type after: TicketSecondaryAssigneeChangedEventResponseAfter
    """

    id: str
    visibility: TicketEventVisibility
    author: TicketSecondaryAssigneeChangedEventResponseAuthor
    created_at_unix_secs: int
    type: TicketSecondaryAssigneeChangedEventResponseType = Field(
        default="secondary_assignee_changed"
    )
    before: Optional[TicketSecondaryAssigneeChangedEventResponseBefore]
    after: Optional[TicketSecondaryAssigneeChangedEventResponseAfter]
