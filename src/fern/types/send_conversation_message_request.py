from __future__ import annotations
from typing import Union
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .user_message_input_item import UserMessageInputItem
from .client_tool_result_item import ClientToolResultItem
from .contextual_update_input_item import ContextualUpdateInputItem


# fernMode variant type for a shared-component member of SendConversationMessageRequestInputItem
class SendConversationMessageRequestInputItem_UserMessage(UserMessageInputItem):
    pass


# fernMode variant type for a shared-component member of SendConversationMessageRequestInputItem
class SendConversationMessageRequestInputItem_ClientToolResult(ClientToolResultItem):
    pass


# fernMode variant type for a shared-component member of SendConversationMessageRequestInputItem
class SendConversationMessageRequestInputItem_ContextualUpdate(
    ContextualUpdateInputItem
):
    pass


# Union type for SendConversationMessageRequestInputItem
# Pydantic will attempt to validate against each type in order
SendConversationMessageRequestInputItem = Union[
    UserMessageInputItem, ClientToolResultItem, ContextualUpdateInputItem
]
# TypeAdapter for runtime validation of SendConversationMessageRequestInputItem
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

SendConversationMessageRequestInputItem_adapter = TypeAdapter(
    SendConversationMessageRequestInputItem
)


class SendConversationMessageRequest(BaseModel):
    """SendConversationMessageRequest

    :param input: Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.
    :type input: List[SendConversationMessageRequestInputItem]
    :param background: If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish., defaults to None
    :type background: bool, optional
    """

    input: List[SendConversationMessageRequestInputItem] = Field(
        description="Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates."
    )
    background: Optional[bool] = Field(
        default=None,
        description="If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish.",
    )
