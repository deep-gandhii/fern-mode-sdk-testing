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


# fernMode variant type for a shared-component member of TicketMessageEventResponseAuthor
class TicketMessageEventResponseAuthor_Requester(TicketEventRequesterAuthorResponse):
    pass


# fernMode variant type for a shared-component member of TicketMessageEventResponseAuthor
class TicketMessageEventResponseAuthor_AiAgent(TicketEventAiAgentAuthorResponse):
    pass


# fernMode variant type for a shared-component member of TicketMessageEventResponseAuthor
class TicketMessageEventResponseAuthor_HumanAgent(TicketEventHumanAgentAuthorResponse):
    pass


# Union type for TicketMessageEventResponseAuthor
# Pydantic will attempt to validate against each type in order
TicketMessageEventResponseAuthor = Union[
    TicketEventRequesterAuthorResponse,
    TicketEventAiAgentAuthorResponse,
    TicketEventHumanAgentAuthorResponse,
]
# TypeAdapter for runtime validation of TicketMessageEventResponseAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketMessageEventResponseAuthor_adapter = TypeAdapter(TicketMessageEventResponseAuthor)


TicketMessageEventResponseType = typing.Union[typing.Literal["message"], typing.Any]


class TicketMessageEventResponse(BaseModel):
    """TicketMessageEventResponse

    :param id: id
    :type id: str
    :param visibility: visibility
    :type visibility: TicketEventVisibility
    :param author: author
    :type author: TicketMessageEventResponseAuthor
    :param created_at_unix_secs: created_at_unix_secs
    :type created_at_unix_secs: int
    :param type: type
    :type type: TicketMessageEventResponseType
    :param body: body
    :type body: str
    """

    id: str
    visibility: TicketEventVisibility
    author: TicketMessageEventResponseAuthor
    created_at_unix_secs: int
    type: TicketMessageEventResponseType = Field(default="message")
    body: str
