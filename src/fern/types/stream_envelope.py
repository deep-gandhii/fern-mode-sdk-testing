from __future__ import annotations
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .stream_ended_event import StreamEndedEvent
from .agent_chat_response_part_client_event import AgentChatResponsePartClientEvent
from .agent_reasoning_response_part_client_event import (
    AgentReasoningResponsePartClientEvent,
)
from .agent_response_client_event import AgentResponseClientEvent
from .agent_tool_request_streamed_event import AgentToolRequestStreamedEvent
from .agent_tool_response_streamed_event import AgentToolResponseStreamedEvent
from .client_tool_call_event import ClientToolCallEvent
from .context_usage_client_event import ContextUsageClientEvent
from .mcp_tool_call_client_event import McpToolCallClientEvent
from .agent_tool_response_full_payload_streamed_event import (
    AgentToolResponseFullPayloadStreamedEvent,
)
from .agent_response_metadata_streamed_event import AgentResponseMetadataStreamedEvent


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_StreamEnded(StreamEndedEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_AgentChatResponsePart(AgentChatResponsePartClientEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_AgentReasoningResponsePart(
    AgentReasoningResponsePartClientEvent
):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_AgentResponse(AgentResponseClientEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_AgentToolRequest(AgentToolRequestStreamedEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_AgentToolResponse(AgentToolResponseStreamedEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_ClientToolCall(ClientToolCallEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_ContextUsage(ContextUsageClientEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_McpToolCall(McpToolCallClientEvent):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_AgentToolResponseFullPayload(
    AgentToolResponseFullPayloadStreamedEvent
):
    pass


# fernMode variant type for a shared-component member of StreamEnvelopeEvent
class StreamEnvelopeEvent_AgentResponseMetadata(AgentResponseMetadataStreamedEvent):
    pass


# Union type for StreamEnvelopeEvent
# Pydantic will attempt to validate against each type in order
StreamEnvelopeEvent = Union[
    StreamEndedEvent,
    AgentChatResponsePartClientEvent,
    AgentReasoningResponsePartClientEvent,
    AgentResponseClientEvent,
    AgentToolRequestStreamedEvent,
    AgentToolResponseStreamedEvent,
    ClientToolCallEvent,
    ContextUsageClientEvent,
    McpToolCallClientEvent,
    AgentToolResponseFullPayloadStreamedEvent,
    AgentResponseMetadataStreamedEvent,
]
# TypeAdapter for runtime validation of StreamEnvelopeEvent
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

StreamEnvelopeEvent_adapter = TypeAdapter(StreamEnvelopeEvent)


class StreamEnvelope(BaseModel):
    """StreamEnvelope

    :param conversation_id: conversation_id
    :type conversation_id: str
    :param turn_id: turn_id
    :type turn_id: str
    :param created_at_unix_ms: created_at_unix_ms
    :type created_at_unix_ms: int
    :param event: event
    :type event: StreamEnvelopeEvent
    """

    conversation_id: str
    turn_id: str
    created_at_unix_ms: int
    event: StreamEnvelopeEvent
