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


class McpToolCall(BaseModel):
    """McpToolCall

    :param mcp_tool_call: mcp_tool_call
    :type mcp_tool_call: McpToolCallMcpToolCall
    :param type: type, defaults to None
    :type type: McpToolCallType, optional
    """

    mcp_tool_call: McpToolCallMcpToolCall
    type: Optional[McpToolCallType] = Field(default=None)


LoadingState = typing.Union[typing.Literal["loading"], typing.Any]


class McpToolCallMcpToolCall_Loading(BaseModel):
    """McpToolCallMcpToolCall_Loading

    :param service_id: service_id
    :type service_id: str
    :param tool_call_id: tool_call_id
    :type tool_call_id: str
    :param tool_name: tool_name
    :type tool_name: str
    :param tool_description: tool_description, defaults to None
    :type tool_description: str, optional
    :param parameters: parameters
    :type parameters: dict
    :param timestamp: timestamp, defaults to None
    :type timestamp: str, optional
    :param state: state
    :type state: LoadingState
    """

    service_id: str
    tool_call_id: str
    tool_name: str
    tool_description: Optional[str] = Field(default=None)
    parameters: dict
    timestamp: Optional[str] = Field(default=None)
    state: LoadingState = Field(default="loading")


AwaitingApprovalState = typing.Union[typing.Literal["awaiting_approval"], typing.Any]


class McpToolCallMcpToolCall_AwaitingApproval(BaseModel):
    """McpToolCallMcpToolCall_AwaitingApproval

    :param service_id: service_id
    :type service_id: str
    :param tool_call_id: tool_call_id
    :type tool_call_id: str
    :param tool_name: tool_name
    :type tool_name: str
    :param tool_description: tool_description, defaults to None
    :type tool_description: str, optional
    :param parameters: parameters
    :type parameters: dict
    :param timestamp: timestamp, defaults to None
    :type timestamp: str, optional
    :param state: state
    :type state: AwaitingApprovalState
    :param approval_timeout_secs: Timeout in seconds for user approval, defaults to None
    :type approval_timeout_secs: int, optional
    """

    service_id: str
    tool_call_id: str
    tool_name: str
    tool_description: Optional[str] = Field(default=None)
    parameters: dict
    timestamp: Optional[str] = Field(default=None)
    state: AwaitingApprovalState = Field(default="awaiting_approval")
    approval_timeout_secs: Optional[int] = Field(
        default=None, description="Timeout in seconds for user approval"
    )


SuccessState = typing.Union[typing.Literal["success"], typing.Any]


class McpToolCallMcpToolCall_Success(BaseModel):
    """McpToolCallMcpToolCall_Success

    :param service_id: service_id
    :type service_id: str
    :param tool_call_id: tool_call_id
    :type tool_call_id: str
    :param tool_name: tool_name
    :type tool_name: str
    :param tool_description: tool_description, defaults to None
    :type tool_description: str, optional
    :param parameters: parameters
    :type parameters: dict
    :param timestamp: timestamp, defaults to None
    :type timestamp: str, optional
    :param state: state
    :type state: SuccessState
    :param result: result
    :type result: List[dict]
    """

    service_id: str
    tool_call_id: str
    tool_name: str
    tool_description: Optional[str] = Field(default=None)
    parameters: dict
    timestamp: Optional[str] = Field(default=None)
    state: SuccessState = Field(default="success")
    result: List[dict]


FailureState = typing.Union[typing.Literal["failure"], typing.Any]


class McpToolCallMcpToolCall_Failure(BaseModel):
    """McpToolCallMcpToolCall_Failure

    :param service_id: service_id
    :type service_id: str
    :param tool_call_id: tool_call_id
    :type tool_call_id: str
    :param tool_name: tool_name
    :type tool_name: str
    :param tool_description: tool_description, defaults to None
    :type tool_description: str, optional
    :param parameters: parameters
    :type parameters: dict
    :param timestamp: timestamp, defaults to None
    :type timestamp: str, optional
    :param state: state
    :type state: FailureState
    :param error_message: error_message
    :type error_message: str
    """

    service_id: str
    tool_call_id: str
    tool_name: str
    tool_description: Optional[str] = Field(default=None)
    parameters: dict
    timestamp: Optional[str] = Field(default=None)
    state: FailureState = Field(default="failure")
    error_message: str


# Union type for McpToolCallMcpToolCall
# Pydantic will attempt to validate against each type in order
McpToolCallMcpToolCall = Union[
    McpToolCallMcpToolCall_Loading,
    McpToolCallMcpToolCall_AwaitingApproval,
    McpToolCallMcpToolCall_Success,
    McpToolCallMcpToolCall_Failure,
]
# TypeAdapter for runtime validation of McpToolCallMcpToolCall
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

McpToolCallMcpToolCall_adapter = TypeAdapter(McpToolCallMcpToolCall)


McpToolCallType = typing.Union[typing.Literal["mcp_tool_call"], typing.Any]


# Rebuild model to resolve forward references from submodels
McpToolCall.model_rebuild()
