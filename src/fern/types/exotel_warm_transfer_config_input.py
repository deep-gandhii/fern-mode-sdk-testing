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


# fernMode variant type for a shared-component member of ExotelWarmTransferConfigInputTransferDestination
class ExotelWarmTransferConfigInputTransferDestination_Phone(PhoneDestinationInput):
    pass


# fernMode variant type for a shared-component member of ExotelWarmTransferConfigInputTransferDestination
class ExotelWarmTransferConfigInputTransferDestination_PhoneDynamicVariable(
    PhoneDynamicVariableDestinationInput
):
    pass


# Union type for ExotelWarmTransferConfigInputTransferDestination
# Pydantic will attempt to validate against each type in order
ExotelWarmTransferConfigInputTransferDestination = Union[
    PhoneDestinationInput, PhoneDynamicVariableDestinationInput
]
# TypeAdapter for runtime validation of ExotelWarmTransferConfigInputTransferDestination
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ExotelWarmTransferConfigInputTransferDestination_adapter = TypeAdapter(
    ExotelWarmTransferConfigInputTransferDestination
)


ExotelWarmTransferConfigInputType = typing.Union[
    typing.Literal["exotel_warm_transfer"], typing.Any
]


class ExotelWarmTransferConfigInput(BaseModel):
    """ExotelWarmTransferConfigInput

    :param transfer_destination: transfer_destination
    :type transfer_destination: ExotelWarmTransferConfigInputTransferDestination
    :param type: type, defaults to None
    :type type: ExotelWarmTransferConfigInputType, optional
    """

    transfer_destination: ExotelWarmTransferConfigInputTransferDestination
    type: Optional[ExotelWarmTransferConfigInputType] = Field(default=None)
