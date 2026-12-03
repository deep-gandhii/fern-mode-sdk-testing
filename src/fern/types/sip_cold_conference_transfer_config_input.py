from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .phone_destination_input import PhoneDestinationInput
from .phone_dynamic_variable_destination_input import (
    PhoneDynamicVariableDestinationInput,
)


# fernMode variant type for a shared-component member of SipColdConferenceTransferConfigInputTransferDestination
class SipColdConferenceTransferConfigInputTransferDestination_Phone(
    PhoneDestinationInput
):
    pass


# fernMode variant type for a shared-component member of SipColdConferenceTransferConfigInputTransferDestination
class SipColdConferenceTransferConfigInputTransferDestination_PhoneDynamicVariable(
    PhoneDynamicVariableDestinationInput
):
    pass


# Union type for SipColdConferenceTransferConfigInputTransferDestination
# Pydantic will attempt to validate against each type in order
SipColdConferenceTransferConfigInputTransferDestination = Union[
    PhoneDestinationInput, PhoneDynamicVariableDestinationInput
]
# TypeAdapter for runtime validation of SipColdConferenceTransferConfigInputTransferDestination
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

SipColdConferenceTransferConfigInputTransferDestination_adapter = TypeAdapter(
    SipColdConferenceTransferConfigInputTransferDestination
)


SipColdConferenceTransferConfigInputType = typing.Union[
    typing.Literal["sip_cold_conference_transfer"], typing.Any
]


class SipColdConferenceTransferConfigInput(BaseModel):
    """SipColdConferenceTransferConfigInput

    :param transfer_destination: transfer_destination
    :type transfer_destination: SipColdConferenceTransferConfigInputTransferDestination
    :param type: type, defaults to None
    :type type: SipColdConferenceTransferConfigInputType, optional
    """

    transfer_destination: SipColdConferenceTransferConfigInputTransferDestination
    type: Optional[SipColdConferenceTransferConfigInputType] = Field(default=None)
