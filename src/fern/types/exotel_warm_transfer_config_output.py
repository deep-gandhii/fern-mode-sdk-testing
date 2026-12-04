from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .phone_destination_output import PhoneDestinationOutput
from .phone_dynamic_variable_destination_output import (
    PhoneDynamicVariableDestinationOutput,
)


# fernMode variant type for a shared-component member of ExotelWarmTransferConfigOutputTransferDestination
class ExotelWarmTransferConfigOutputTransferDestination_Phone(PhoneDestinationOutput):
    pass


# fernMode variant type for a shared-component member of ExotelWarmTransferConfigOutputTransferDestination
class ExotelWarmTransferConfigOutputTransferDestination_PhoneDynamicVariable(
    PhoneDynamicVariableDestinationOutput
):
    pass


# Union type for ExotelWarmTransferConfigOutputTransferDestination
# Pydantic will attempt to validate against each type in order
ExotelWarmTransferConfigOutputTransferDestination = Union[
    PhoneDestinationOutput, PhoneDynamicVariableDestinationOutput
]
# TypeAdapter for runtime validation of ExotelWarmTransferConfigOutputTransferDestination
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ExotelWarmTransferConfigOutputTransferDestination_adapter = TypeAdapter(
    ExotelWarmTransferConfigOutputTransferDestination
)


ExotelWarmTransferConfigOutputType = typing.Union[
    typing.Literal["exotel_warm_transfer"], typing.Any
]


class ExotelWarmTransferConfigOutput(BaseModel):
    """ExotelWarmTransferConfigOutput

    :param transfer_destination: transfer_destination
    :type transfer_destination: ExotelWarmTransferConfigOutputTransferDestination
    :param type: type
    :type type: ExotelWarmTransferConfigOutputType
    """

    transfer_destination: ExotelWarmTransferConfigOutputTransferDestination
    type: ExotelWarmTransferConfigOutputType = Field(default="exotel_warm_transfer")
