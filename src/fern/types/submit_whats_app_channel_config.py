from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .whats_app_voice_config import WhatsAppVoiceConfig
from .submit_whats_app_message_config import SubmitWhatsAppMessageConfig

SubmitWhatsAppChannelConfigChannel = typing.Union[
    typing.Literal["whatsapp"], typing.Any
]


# fernMode variant type for a shared-component member of SubmitWhatsAppChannelConfigModeConfig
class SubmitWhatsAppChannelConfigModeConfig_Voice(WhatsAppVoiceConfig):
    pass


# fernMode variant type for a shared-component member of SubmitWhatsAppChannelConfigModeConfig
class SubmitWhatsAppChannelConfigModeConfig_Message(SubmitWhatsAppMessageConfig):
    pass


# Union type for SubmitWhatsAppChannelConfigModeConfig
# Pydantic will attempt to validate against each type in order
SubmitWhatsAppChannelConfigModeConfig = Union[
    WhatsAppVoiceConfig, SubmitWhatsAppMessageConfig
]
# TypeAdapter for runtime validation of SubmitWhatsAppChannelConfigModeConfig
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

SubmitWhatsAppChannelConfigModeConfig_adapter = TypeAdapter(
    SubmitWhatsAppChannelConfigModeConfig
)


class SubmitWhatsAppChannelConfig(BaseModel):
    """SubmitWhatsAppChannelConfig

    :param channel: channel, defaults to None
    :type channel: SubmitWhatsAppChannelConfigChannel, optional
    :param whatsapp_phone_number_id: The WhatsApp phone number to call or message from.
    :type whatsapp_phone_number_id: str
    :param mode_config: mode_config
    :type mode_config: SubmitWhatsAppChannelConfigModeConfig
    """

    channel: Optional[SubmitWhatsAppChannelConfigChannel] = Field(default=None)
    whatsapp_phone_number_id: str = Field(
        description="The WhatsApp phone number to call or message from."
    )
    mode_config: SubmitWhatsAppChannelConfigModeConfig
