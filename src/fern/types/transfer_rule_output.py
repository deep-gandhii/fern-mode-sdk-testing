from __future__ import annotations
from typing import Union
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .twilio_transfer_output import TwilioTransferOutput
from .sip_transfer_output import SipTransferOutput
from .exotel_transfer_output import ExotelTransferOutput


# fernMode variant type for a shared-component member of TransferRuleOutputProviderConfigsItem
class TransferRuleOutputProviderConfigsItem_Twilio(TwilioTransferOutput):
    pass


# fernMode variant type for a shared-component member of TransferRuleOutputProviderConfigsItem
class TransferRuleOutputProviderConfigsItem_SipTrunk(SipTransferOutput):
    pass


# fernMode variant type for a shared-component member of TransferRuleOutputProviderConfigsItem
class TransferRuleOutputProviderConfigsItem_Exotel(ExotelTransferOutput):
    pass


# Union type for TransferRuleOutputProviderConfigsItem
# Pydantic will attempt to validate against each type in order
TransferRuleOutputProviderConfigsItem = Union[
    TwilioTransferOutput, SipTransferOutput, ExotelTransferOutput
]
# TypeAdapter for runtime validation of TransferRuleOutputProviderConfigsItem
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TransferRuleOutputProviderConfigsItem_adapter = TypeAdapter(
    TransferRuleOutputProviderConfigsItem
)


class TransferRuleOutput(BaseModel):
    """TransferRuleOutput

    :param provider_configs: At most one transfer configuration per telephony provider. A provider without an entry cannot use this transfer rule.
    :type provider_configs: List[TransferRuleOutputProviderConfigsItem]
    :param condition: When the agent should pick this transfer. Supports dynamic variables.
    :type condition: str
    """

    provider_configs: List[TransferRuleOutputProviderConfigsItem] = Field(
        description="At most one transfer configuration per telephony provider. A provider without an entry cannot use this transfer rule."
    )
    condition: str = Field(
        description="When the agent should pick this transfer. Supports dynamic variables."
    )
