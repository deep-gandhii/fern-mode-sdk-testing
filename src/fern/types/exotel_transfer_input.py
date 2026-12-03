from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .exotel_cold_blind_transfer_config_input import ExotelColdBlindTransferConfigInput
from .exotel_warm_transfer_config_input import ExotelWarmTransferConfigInput

ExotelTransferInputType = typing.Union[typing.Literal["exotel"], typing.Any]


# fernMode variant type for a shared-component member of ExotelTransferInputConfig
class ExotelTransferInputConfig_ExotelColdBlindTransfer(
    ExotelColdBlindTransferConfigInput
):
    pass


# fernMode variant type for a shared-component member of ExotelTransferInputConfig
class ExotelTransferInputConfig_ExotelWarmTransfer(ExotelWarmTransferConfigInput):
    pass


# Union type for ExotelTransferInputConfig
# Pydantic will attempt to validate against each type in order
ExotelTransferInputConfig = Union[
    ExotelColdBlindTransferConfigInput, ExotelWarmTransferConfigInput
]
# TypeAdapter for runtime validation of ExotelTransferInputConfig
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ExotelTransferInputConfig_adapter = TypeAdapter(ExotelTransferInputConfig)


class ExotelTransferInput(BaseModel):
    """ExotelTransferInput

    :param type: type, defaults to None
    :type type: ExotelTransferInputType, optional
    :param config: config
    :type config: ExotelTransferInputConfig
    """

    type: Optional[ExotelTransferInputType] = Field(default=None)
    config: ExotelTransferInputConfig
