from __future__ import annotations
import typing
from typing import Union
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .ticket_event_visibility import TicketEventVisibility
from .ticket_subscriber_response import TicketSubscriberResponse
from .ticket_event_requester_author_response import TicketEventRequesterAuthorResponse
from .ticket_event_ai_agent_author_response import TicketEventAiAgentAuthorResponse
from .ticket_event_human_agent_author_response import (
    TicketEventHumanAgentAuthorResponse,
)


# fernMode variant type for a shared-component member of TicketSubscribersChangedEventResponseAuthor
class TicketSubscribersChangedEventResponseAuthor_Requester(
    TicketEventRequesterAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketSubscribersChangedEventResponseAuthor
class TicketSubscribersChangedEventResponseAuthor_AiAgent(
    TicketEventAiAgentAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketSubscribersChangedEventResponseAuthor
class TicketSubscribersChangedEventResponseAuthor_HumanAgent(
    TicketEventHumanAgentAuthorResponse
):
    pass


# Union type for TicketSubscribersChangedEventResponseAuthor
# Pydantic will attempt to validate against each type in order
TicketSubscribersChangedEventResponseAuthor = Union[
    TicketEventRequesterAuthorResponse,
    TicketEventAiAgentAuthorResponse,
    TicketEventHumanAgentAuthorResponse,
]
# TypeAdapter for runtime validation of TicketSubscribersChangedEventResponseAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketSubscribersChangedEventResponseAuthor_adapter = TypeAdapter(
    TicketSubscribersChangedEventResponseAuthor
)


TicketSubscribersChangedEventResponseType = typing.Union[
    typing.Literal["subscribers_changed"], typing.Any
]


class TicketSubscribersChangedEventResponse(BaseModel):
    """TicketSubscribersChangedEventResponse

    :param id: id
    :type id: str
    :param visibility: visibility
    :type visibility: TicketEventVisibility
    :param author: author
    :type author: TicketSubscribersChangedEventResponseAuthor
    :param created_at_unix_secs: created_at_unix_secs
    :type created_at_unix_secs: int
    :param type: type
    :type type: TicketSubscribersChangedEventResponseType
    :param before: before
    :type before: List[TicketSubscriberResponse]
    :param after: after
    :type after: List[TicketSubscriberResponse]
    """

    id: str
    visibility: TicketEventVisibility
    author: TicketSubscribersChangedEventResponseAuthor
    created_at_unix_secs: int
    type: TicketSubscribersChangedEventResponseType = Field(
        default="subscribers_changed"
    )
    before: List[TicketSubscriberResponse]
    after: List[TicketSubscriberResponse]
