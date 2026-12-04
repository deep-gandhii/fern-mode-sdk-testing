from __future__ import annotations
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from .utils.base_model import BaseModel


class MergeAgentConversationTicketsRequestModel(BaseModel):
    """MergeAgentConversationTicketsRequestModel

    :param source_ticket_ids: Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue.
    :type source_ticket_ids: List[str]
    """

    source_ticket_ids: List[str] = Field(
        description="Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue."
    )
