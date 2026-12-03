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


# fernMode variant type for a shared-component member of TicketSubjectChangedEventResponseAuthor
class TicketSubjectChangedEventResponseAuthor_Requester(
    TicketEventRequesterAuthorResponse
):
    pass


# fernMode variant type for a shared-component member of TicketSubjectChangedEventResponseAuthor
class TicketSubjectChangedEventResponseAuthor_AiAgent(TicketEventAiAgentAuthorResponse):
    pass


# fernMode variant type for a shared-component member of TicketSubjectChangedEventResponseAuthor
class TicketSubjectChangedEventResponseAuthor_HumanAgent(
    TicketEventHumanAgentAuthorResponse
):
    pass


# Union type for TicketSubjectChangedEventResponseAuthor
# Pydantic will attempt to validate against each type in order
TicketSubjectChangedEventResponseAuthor = Union[
    TicketEventRequesterAuthorResponse,
    TicketEventAiAgentAuthorResponse,
    TicketEventHumanAgentAuthorResponse,
]
# TypeAdapter for runtime validation of TicketSubjectChangedEventResponseAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TicketSubjectChangedEventResponseAuthor_adapter = TypeAdapter(
    TicketSubjectChangedEventResponseAuthor
)


TicketSubjectChangedEventResponseType = typing.Union[
    typing.Literal["subject_changed"], typing.Any
]


class TicketSubjectChangedEventResponse(BaseModel):
    """TicketSubjectChangedEventResponse

    :param id: id
    :type id: str
    :param visibility: visibility
    :type visibility: TicketEventVisibility
    :param author: author
    :type author: TicketSubjectChangedEventResponseAuthor
    :param created_at_unix_secs: created_at_unix_secs
    :type created_at_unix_secs: int
    :param type: type
    :type type: TicketSubjectChangedEventResponseType
    :param before: before
    :type before: str
    :param after: after
    :type after: str
    """

    id: str
    visibility: TicketEventVisibility
    author: TicketSubjectChangedEventResponseAuthor
    created_at_unix_secs: int
    type: TicketSubjectChangedEventResponseType = Field(default="subject_changed")
    before: str
    after: str
