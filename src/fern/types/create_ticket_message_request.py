from __future__ import annotations
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .ticket_event_visibility import TicketEventVisibility
from .ticket_status import TicketStatus
from .ticket_requester_author_request import TicketRequesterAuthorRequest
from .ticket_human_agent_author_request import TicketHumanAgentAuthorRequest


# fernMode variant type for a shared-component member of CreateTicketMessageRequestAuthor
class CreateTicketMessageRequestAuthor_Requester(TicketRequesterAuthorRequest):
    pass


# fernMode variant type for a shared-component member of CreateTicketMessageRequestAuthor
class CreateTicketMessageRequestAuthor_HumanAgent(TicketHumanAgentAuthorRequest):
    pass


# Union type for CreateTicketMessageRequestAuthor
# Pydantic will attempt to validate against each type in order
CreateTicketMessageRequestAuthor = Union[
    TicketRequesterAuthorRequest, TicketHumanAgentAuthorRequest
]
# TypeAdapter for runtime validation of CreateTicketMessageRequestAuthor
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

CreateTicketMessageRequestAuthor_adapter = TypeAdapter(CreateTicketMessageRequestAuthor)


class CreateTicketMessageRequest(BaseModel):
    """CreateTicketMessageRequest

    :param author: author
    :type author: CreateTicketMessageRequestAuthor
    :param body: body
    :type body: str
    :param visibility: visibility
    :type visibility: TicketEventVisibility
    :param status: status, defaults to None
    :type status: TicketStatus, optional
    """

    author: CreateTicketMessageRequestAuthor
    body: str
    visibility: TicketEventVisibility
    status: Optional[TicketStatus] = Field(default=None)
