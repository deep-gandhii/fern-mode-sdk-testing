from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .plain_platform_metadata import PlainPlatformMetadata
from .zendesk_platform_metadata import ZendeskPlatformMetadata
from .slack_platform_metadata import SlackPlatformMetadata

AsyncConversationMetadataDeliveryStatus = typing.Union[
    typing.Literal["pending", "success", "failed"], typing.Any
]


# fernMode variant type for a shared-component member of AsyncConversationMetadataPlatformMetadata
class AsyncConversationMetadataPlatformMetadata_PlainIntegration(PlainPlatformMetadata):
    pass


# fernMode variant type for a shared-component member of AsyncConversationMetadataPlatformMetadata
class AsyncConversationMetadataPlatformMetadata_ZendeskIntegration(
    ZendeskPlatformMetadata
):
    pass


# fernMode variant type for a shared-component member of AsyncConversationMetadataPlatformMetadata
class AsyncConversationMetadataPlatformMetadata_SlackIntegration(SlackPlatformMetadata):
    pass


# Union type for AsyncConversationMetadataPlatformMetadata
# Pydantic will attempt to validate against each type in order
AsyncConversationMetadataPlatformMetadata = Union[
    PlainPlatformMetadata, ZendeskPlatformMetadata, SlackPlatformMetadata
]
# TypeAdapter for runtime validation of AsyncConversationMetadataPlatformMetadata
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

AsyncConversationMetadataPlatformMetadata_adapter = TypeAdapter(
    AsyncConversationMetadataPlatformMetadata
)


class AsyncConversationMetadata(BaseModel):
    """Metadata for async conversation delivery (Zendesk, Slack, etc.).

    :param delivery_status: delivery_status
    :type delivery_status: AsyncConversationMetadataDeliveryStatus
    :param delivery_timestamp: delivery_timestamp
    :type delivery_timestamp: int
    :param delivery_error: delivery_error, defaults to None
    :type delivery_error: str, optional
    :param external_system: external_system
    :type external_system: str
    :param external_id: external_id
    :type external_id: str
    :param external_link: external_link, defaults to None
    :type external_link: str, optional
    :param retry_count: retry_count, defaults to None
    :type retry_count: int, optional
    :param last_retry_timestamp: last_retry_timestamp, defaults to None
    :type last_retry_timestamp: int, optional
    :param last_processed_external_message_id: last_processed_external_message_id, defaults to None
    :type last_processed_external_message_id: str, optional
    :param integration_trigger_id: integration_trigger_id, defaults to None
    :type integration_trigger_id: str, optional
    :param platform_metadata: platform_metadata, defaults to None
    :type platform_metadata: AsyncConversationMetadataPlatformMetadata, optional
    """

    delivery_status: AsyncConversationMetadataDeliveryStatus
    delivery_timestamp: int
    delivery_error: Optional[str] = Field(default=None)
    external_system: str
    external_id: str
    external_link: Optional[str] = Field(default=None)
    retry_count: Optional[int] = Field(default=None)
    last_retry_timestamp: Optional[int] = Field(default=None)
    last_processed_external_message_id: Optional[str] = Field(default=None)
    integration_trigger_id: Optional[str] = Field(default=None)
    platform_metadata: Optional[AsyncConversationMetadataPlatformMetadata] = Field(
        default=None
    )
