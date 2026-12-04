from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .exotel_cold_blind_transfer_config_output import (
    ExotelColdBlindTransferConfigOutput,
)
from .exotel_warm_transfer_config_output import ExotelWarmTransferConfigOutput

ExotelTransferOutputType = typing.Union[typing.Literal["exotel"], typing.Any]


# fernMode variant type for a shared-component member of ExotelTransferOutputConfig
class ExotelTransferOutputConfig_ExotelColdBlindTransfer(
    ExotelColdBlindTransferConfigOutput
):
    pass


# fernMode variant type for a shared-component member of ExotelTransferOutputConfig
class ExotelTransferOutputConfig_ExotelWarmTransfer(ExotelWarmTransferConfigOutput):
    pass


# Union type for ExotelTransferOutputConfig
# Pydantic will attempt to validate against each type in order
ExotelTransferOutputConfig = Union[
    ExotelColdBlindTransferConfigOutput, ExotelWarmTransferConfigOutput
]
# TypeAdapter for runtime validation of ExotelTransferOutputConfig
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ExotelTransferOutputConfig_adapter = TypeAdapter(ExotelTransferOutputConfig)


class ExotelTransferOutput(BaseModel):
    """ExotelTransferOutput

    :param type: type
    :type type: ExotelTransferOutputType
    :param config: config
    :type config: ExotelTransferOutputConfig
    """

    type: ExotelTransferOutputType = Field(default="exotel")
    config: ExotelTransferOutputConfig
