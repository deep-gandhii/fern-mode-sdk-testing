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
from .custom_sip_header import CustomSipHeader
from .custom_sip_header_with_dynamic_variable import CustomSipHeaderWithDynamicVariable
from .phone_destination_output import PhoneDestinationOutput
from .phone_dynamic_variable_destination_output import (
    PhoneDynamicVariableDestinationOutput,
)


# fernMode variant type for a shared-component member of SipColdConferenceTransferConfigOutputCustomSipHeadersItem
class SipColdConferenceTransferConfigOutputCustomSipHeadersItem_Static(CustomSipHeader):
    pass


# fernMode variant type for a shared-component member of SipColdConferenceTransferConfigOutputCustomSipHeadersItem
class SipColdConferenceTransferConfigOutputCustomSipHeadersItem_Dynamic(
    CustomSipHeaderWithDynamicVariable
):
    pass


# Union type for SipColdConferenceTransferConfigOutputCustomSipHeadersItem
# Pydantic will attempt to validate against each type in order
SipColdConferenceTransferConfigOutputCustomSipHeadersItem = Union[
    CustomSipHeader, CustomSipHeaderWithDynamicVariable
]
# TypeAdapter for runtime validation of SipColdConferenceTransferConfigOutputCustomSipHeadersItem
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

SipColdConferenceTransferConfigOutputCustomSipHeadersItem_adapter = TypeAdapter(
    SipColdConferenceTransferConfigOutputCustomSipHeadersItem
)


# fernMode variant type for a shared-component member of SipColdConferenceTransferConfigOutputTransferDestination
class SipColdConferenceTransferConfigOutputTransferDestination_Phone(
    PhoneDestinationOutput
):
    pass


# fernMode variant type for a shared-component member of SipColdConferenceTransferConfigOutputTransferDestination
class SipColdConferenceTransferConfigOutputTransferDestination_PhoneDynamicVariable(
    PhoneDynamicVariableDestinationOutput
):
    pass


# Union type for SipColdConferenceTransferConfigOutputTransferDestination
# Pydantic will attempt to validate against each type in order
SipColdConferenceTransferConfigOutputTransferDestination = Union[
    PhoneDestinationOutput, PhoneDynamicVariableDestinationOutput
]
# TypeAdapter for runtime validation of SipColdConferenceTransferConfigOutputTransferDestination
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

SipColdConferenceTransferConfigOutputTransferDestination_adapter = TypeAdapter(
    SipColdConferenceTransferConfigOutputTransferDestination
)


SipColdConferenceTransferConfigOutputType = typing.Union[
    typing.Literal["sip_cold_conference_transfer"], typing.Any
]


class SipColdConferenceTransferConfigOutput(BaseModel):
    """SipColdConferenceTransferConfigOutput

    :param custom_sip_headers: Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference.
    :type custom_sip_headers: List[SipColdConferenceTransferConfigOutputCustomSipHeadersItem]
    :param transfer_destination: transfer_destination
    :type transfer_destination: SipColdConferenceTransferConfigOutputTransferDestination
    :param type: type
    :type type: SipColdConferenceTransferConfigOutputType
    """

    custom_sip_headers: List[
        SipColdConferenceTransferConfigOutputCustomSipHeadersItem
    ] = Field(
        description="Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference."
    )
    transfer_destination: SipColdConferenceTransferConfigOutputTransferDestination
    type: SipColdConferenceTransferConfigOutputType = Field(
        default="sip_cold_conference_transfer"
    )
