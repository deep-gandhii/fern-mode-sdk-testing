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


# fernMode variant type for a shared-component member of ExotelColdBlindTransferConfigInputTransferDestination
class ExotelColdBlindTransferConfigInputTransferDestination_Phone(
    PhoneDestinationInput
):
    pass


# fernMode variant type for a shared-component member of ExotelColdBlindTransferConfigInputTransferDestination
class ExotelColdBlindTransferConfigInputTransferDestination_PhoneDynamicVariable(
    PhoneDynamicVariableDestinationInput
):
    pass


# Union type for ExotelColdBlindTransferConfigInputTransferDestination
# Pydantic will attempt to validate against each type in order
ExotelColdBlindTransferConfigInputTransferDestination = Union[
    PhoneDestinationInput, PhoneDynamicVariableDestinationInput
]
# TypeAdapter for runtime validation of ExotelColdBlindTransferConfigInputTransferDestination
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ExotelColdBlindTransferConfigInputTransferDestination_adapter = TypeAdapter(
    ExotelColdBlindTransferConfigInputTransferDestination
)


ExotelColdBlindTransferConfigInputType = typing.Union[
    typing.Literal["exotel_cold_blind_transfer"], typing.Any
]


class ExotelColdBlindTransferConfigInput(BaseModel):
    """ExotelColdBlindTransferConfigInput

    :param transfer_destination: transfer_destination
    :type transfer_destination: ExotelColdBlindTransferConfigInputTransferDestination
    :param type: type, defaults to None
    :type type: ExotelColdBlindTransferConfigInputType, optional
    """

    transfer_destination: ExotelColdBlindTransferConfigInputTransferDestination
    type: Optional[ExotelColdBlindTransferConfigInputType] = Field(default=None)
