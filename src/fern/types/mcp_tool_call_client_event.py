from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .mcp_tool_call_client_event_loading_data import McpToolCallClientEventLoadingData
from .mcp_tool_call_client_event_awaiting_approval_data import (
    McpToolCallClientEventAwaitingApprovalData,
)
from .mcp_tool_call_client_event_success_data import McpToolCallClientEventSuccessData
from .mcp_tool_call_client_event_failure_data import McpToolCallClientEventFailureData


class McpToolCallClientEvent(BaseModel):
    """McpToolCallClientEvent

    :param mcp_tool_call: mcp_tool_call
    :type mcp_tool_call: McpToolCallClientEventMcpToolCall
    :param type: type, defaults to None
    :type type: McpToolCallClientEventType, optional
    """

    mcp_tool_call: McpToolCallClientEventMcpToolCall
    type: Optional[McpToolCallClientEventType] = Field(default=None)


# fernMode variant type for a shared-component member of McpToolCallClientEventMcpToolCall
class McpToolCallClientEventMcpToolCall_Loading(McpToolCallClientEventLoadingData):
    pass


# fernMode variant type for a shared-component member of McpToolCallClientEventMcpToolCall
class McpToolCallClientEventMcpToolCall_AwaitingApproval(
    McpToolCallClientEventAwaitingApprovalData
):
    pass


# fernMode variant type for a shared-component member of McpToolCallClientEventMcpToolCall
class McpToolCallClientEventMcpToolCall_Success(McpToolCallClientEventSuccessData):
    pass


# fernMode variant type for a shared-component member of McpToolCallClientEventMcpToolCall
class McpToolCallClientEventMcpToolCall_Failure(McpToolCallClientEventFailureData):
    pass


# Union type for McpToolCallClientEventMcpToolCall
# Pydantic will attempt to validate against each type in order
McpToolCallClientEventMcpToolCall = Union[
    McpToolCallClientEventLoadingData,
    McpToolCallClientEventAwaitingApprovalData,
    McpToolCallClientEventSuccessData,
    McpToolCallClientEventFailureData,
]
# TypeAdapter for runtime validation of McpToolCallClientEventMcpToolCall
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

McpToolCallClientEventMcpToolCall_adapter = TypeAdapter(
    McpToolCallClientEventMcpToolCall
)


McpToolCallClientEventType = typing.Union[typing.Literal["mcp_tool_call"], typing.Any]


# Rebuild model to resolve forward references from submodels
McpToolCallClientEvent.model_rebuild()
