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
from .uui_transfer_config import UuiTransferConfig
from .custom_sip_header import CustomSipHeader
from .custom_sip_header_with_dynamic_variable import CustomSipHeaderWithDynamicVariable
from .phone_destination_output import PhoneDestinationOutput
from .sip_uri_destination_output import SipUriDestinationOutput
from .phone_dynamic_variable_destination_output import (
    PhoneDynamicVariableDestinationOutput,
)
from .sip_uri_dynamic_variable_destination_output import (
    SipUriDynamicVariableDestinationOutput,
)


# fernMode variant type for a shared-component member of SipColdReferTransferConfigOutputCustomSipHeadersItem
class SipColdReferTransferConfigOutputCustomSipHeadersItem_Static(CustomSipHeader):
    pass


# fernMode variant type for a shared-component member of SipColdReferTransferConfigOutputCustomSipHeadersItem
class SipColdReferTransferConfigOutputCustomSipHeadersItem_Dynamic(
    CustomSipHeaderWithDynamicVariable
):
    pass


# Union type for SipColdReferTransferConfigOutputCustomSipHeadersItem
# Pydantic will attempt to validate against each type in order
SipColdReferTransferConfigOutputCustomSipHeadersItem = Union[
    CustomSipHeader, CustomSipHeaderWithDynamicVariable
]
# TypeAdapter for runtime validation of SipColdReferTransferConfigOutputCustomSipHeadersItem
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

SipColdReferTransferConfigOutputCustomSipHeadersItem_adapter = TypeAdapter(
    SipColdReferTransferConfigOutputCustomSipHeadersItem
)


# fernMode variant type for a shared-component member of SipColdReferTransferConfigOutputTransferDestination
class SipColdReferTransferConfigOutputTransferDestination_Phone(PhoneDestinationOutput):
    pass


# fernMode variant type for a shared-component member of SipColdReferTransferConfigOutputTransferDestination
class SipColdReferTransferConfigOutputTransferDestination_SipUri(
    SipUriDestinationOutput
):
    pass


# fernMode variant type for a shared-component member of SipColdReferTransferConfigOutputTransferDestination
class SipColdReferTransferConfigOutputTransferDestination_PhoneDynamicVariable(
    PhoneDynamicVariableDestinationOutput
):
    pass


# fernMode variant type for a shared-component member of SipColdReferTransferConfigOutputTransferDestination
class SipColdReferTransferConfigOutputTransferDestination_SipUriDynamicVariable(
    SipUriDynamicVariableDestinationOutput
):
    pass


# Union type for SipColdReferTransferConfigOutputTransferDestination
# Pydantic will attempt to validate against each type in order
SipColdReferTransferConfigOutputTransferDestination = Union[
    PhoneDestinationOutput,
    SipUriDestinationOutput,
    PhoneDynamicVariableDestinationOutput,
    SipUriDynamicVariableDestinationOutput,
]
# TypeAdapter for runtime validation of SipColdReferTransferConfigOutputTransferDestination
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

SipColdReferTransferConfigOutputTransferDestination_adapter = TypeAdapter(
    SipColdReferTransferConfigOutputTransferDestination
)


SipColdReferTransferConfigOutputType = typing.Union[
    typing.Literal["sip_cold_refer_transfer"], typing.Any
]


class SipColdReferTransferConfigOutput(BaseModel):
    """SipColdReferTransferConfigOutput

    :param custom_sip_headers: Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference.
    :type custom_sip_headers: List[SipColdReferTransferConfigOutputCustomSipHeadersItem]
    :param transfer_destination: transfer_destination
    :type transfer_destination: SipColdReferTransferConfigOutputTransferDestination
    :param type: type
    :type type: SipColdReferTransferConfigOutputType
    :param uui: User-to-User Information (RFC 7433) attached to the REFER. Carries call context such as CRM identifiers or escalation reason across the transfer boundary.
    :type uui: UuiTransferConfig
    :param play_dialtone: Play a ringing tone on the original call leg while the REFER completes. Disable if the receiving SBC/contact center should not hear it; the caller then hears silence until the transfer completes.
    :type play_dialtone: bool
    """

    custom_sip_headers: List[SipColdReferTransferConfigOutputCustomSipHeadersItem] = (
        Field(
            description="Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference."
        )
    )
    transfer_destination: SipColdReferTransferConfigOutputTransferDestination
    type: SipColdReferTransferConfigOutputType = Field(
        default="sip_cold_refer_transfer"
    )
    uui: UuiTransferConfig = Field(
        description="User-to-User Information (RFC 7433) attached to the REFER. Carries call context such as CRM identifiers or escalation reason across the transfer boundary."
    )
    play_dialtone: bool = Field(
        description="Play a ringing tone on the original call leg while the REFER completes. Disable if the receiving SBC/contact center should not hear it; the caller then hears silence until the transfer completes."
    )
