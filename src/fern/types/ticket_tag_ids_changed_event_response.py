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
from .ticket_event_requester_author_response import TicketEventRequesterAuthorResponse
from .ticket_event_ai_agent_author_response import TicketEventAiAgentAuthorResponse
from .ticket_event_human_agent_author_response import (
    TicketEventHumanAgentAuthorResponse,
)


# fernMode variant type for a shared-component member of TicketTagIdsChangedEventResponseAuthor
class TicketTagIdsChangedEventResponseAuthor_Requester(
    TicketEventRequesterAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketTagIdsChangedEventResponseAuthor
class TicketTagIdsChangedEventResponseAuthor_AiAgent(TicketEventAiAgentAuthorResponse):
    pass


# fernMode variant type for a shared-component member of TicketTagIdsChangedEventResponseAuthor
class TicketTagIdsChangedEventResponseAuthor_HumanAgent(
    TicketEventHumanAgentAuthorResponse
):
    pass


# Union type for TicketTagIdsChangedEventResponseAuthor
# Pydantic will attempt to validate against each type in order
TicketTagIdsChangedEventResponseAuthor = Union[
    TicketEventRequesterAuthorResponse,
    TicketEventAiAgentAuthorResponse,
    TicketEventHumanAgentAuthorResponse,
]
# TypeAdapter for runtime validation of TicketTagIdsChangedEventResponseAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketTagIdsChangedEventResponseAuthor_adapter = TypeAdapter(
    TicketTagIdsChangedEventResponseAuthor
)


TicketTagIdsChangedEventResponseType = typing.Union[
    typing.Literal["tag_ids_changed"], typing.Any
]


class TicketTagIdsChangedEventResponse(BaseModel):
    """TicketTagIdsChangedEventResponse

    :param id: id
    :type id: str
    :param visibility: visibility
    :type visibility: TicketEventVisibility
    :param author: author
    :type author: TicketTagIdsChangedEventResponseAuthor
    :param created_at_unix_secs: created_at_unix_secs
    :type created_at_unix_secs: int
    :param type: type
    :type type: TicketTagIdsChangedEventResponseType
    :param before: before
    :type before: List[str]
    :param after: after
    :type after: List[str]
    """

    id: str
    visibility: TicketEventVisibility
    author: TicketTagIdsChangedEventResponseAuthor
    created_at_unix_secs: int
    type: TicketTagIdsChangedEventResponseType = Field(default="tag_ids_changed")
    before: List[str]
    after: List[str]
