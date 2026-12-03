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
from .post_dial_digits_static import PostDialDigitsStatic
from .post_dial_digits_dynamic_variable import PostDialDigitsDynamicVariable


# fernMode variant type for a shared-component member of TwilioWarmConferenceTransferConfigInputTransferDestination
class TwilioWarmConferenceTransferConfigInputTransferDestination_Phone(
    PhoneDestinationInput
):
    pass


# fernMode variant type for a shared-component member of TwilioWarmConferenceTransferConfigInputTransferDestination
class TwilioWarmConferenceTransferConfigInputTransferDestination_PhoneDynamicVariable(
    PhoneDynamicVariableDestinationInput
):
    pass


# Union type for TwilioWarmConferenceTransferConfigInputTransferDestination
# Pydantic will attempt to validate against each type in order
TwilioWarmConferenceTransferConfigInputTransferDestination = Union[
    PhoneDestinationInput, PhoneDynamicVariableDestinationInput
]
# TypeAdapter for runtime validation of TwilioWarmConferenceTransferConfigInputTransferDestination
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TwilioWarmConferenceTransferConfigInputTransferDestination_adapter = TypeAdapter(
    TwilioWarmConferenceTransferConfigInputTransferDestination
)


# fernMode variant type for a shared-component member of TwilioWarmConferenceTransferConfigInputPostDialDigits
class TwilioWarmConferenceTransferConfigInputPostDialDigits_Static(
    PostDialDigitsStatic
):
    pass


# fernMode variant type for a shared-component member of TwilioWarmConferenceTransferConfigInputPostDialDigits
class TwilioWarmConferenceTransferConfigInputPostDialDigits_Dynamic(
    PostDialDigitsDynamicVariable
):
    pass


# Union type for TwilioWarmConferenceTransferConfigInputPostDialDigits
# Pydantic will attempt to validate against each type in order
TwilioWarmConferenceTransferConfigInputPostDialDigits = Union[
    PostDialDigitsStatic, PostDialDigitsDynamicVariable
]
# TypeAdapter for runtime validation of TwilioWarmConferenceTransferConfigInputPostDialDigits
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TwilioWarmConferenceTransferConfigInputPostDialDigits_adapter = TypeAdapter(
    TwilioWarmConferenceTransferConfigInputPostDialDigits
)


TwilioWarmConferenceTransferConfigInputType = typing.Union[
    typing.Literal["twilio_warm_conference_transfer"], typing.Any
]


class TwilioWarmConferenceTransferConfigInput(BaseModel):
    """TwilioWarmConferenceTransferConfigInput

    :param transfer_destination: transfer_destination
    :type transfer_destination: TwilioWarmConferenceTransferConfigInputTransferDestination
    :param post_dial_digits: DTMF digits to send after the call connects (e.g. 'ww1234' for an extension). Static or a dynamic variable reference. Use 'w' for a 0.5s pause., defaults to None
    :type post_dial_digits: TwilioWarmConferenceTransferConfigInputPostDialDigits, optional
    :param type: type, defaults to None
    :type type: TwilioWarmConferenceTransferConfigInputType, optional
    """

    transfer_destination: TwilioWarmConferenceTransferConfigInputTransferDestination
    post_dial_digits: Optional[
        TwilioWarmConferenceTransferConfigInputPostDialDigits
    ] = Field(
        default=None,
        description="DTMF digits to send after the call connects (e.g. 'ww1234' for an extension). Static or a dynamic variable reference. Use 'w' for a 0.5s pause.",
    )
    type: Optional[TwilioWarmConferenceTransferConfigInputType] = Field(default=None)
