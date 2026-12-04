from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .create_twilio_phone_number_request import CreateTwilioPhoneNumberRequest
from .create_exotel_phone_number_request import CreateExotelPhoneNumberRequest
from .create_sip_trunk_phone_number_request import CreateSipTrunkPhoneNumberRequest


# fernMode variant type for a shared-component member of CreatePhoneNumbersRequestBody
class CreatePhoneNumbersRequestBody_Twilio(CreateTwilioPhoneNumberRequest):
    pass


# fernMode variant type for a shared-component member of CreatePhoneNumbersRequestBody
class CreatePhoneNumbersRequestBody_Exotel(CreateExotelPhoneNumberRequest):
    pass


# fernMode variant type for a shared-component member of CreatePhoneNumbersRequestBody
class CreatePhoneNumbersRequestBody_SipTrunk(CreateSipTrunkPhoneNumberRequest):
    pass


# Union type for CreatePhoneNumbersRequestBody
# Pydantic will attempt to validate against each type in order
CreatePhoneNumbersRequestBody = Union[
    CreateTwilioPhoneNumberRequest,
    CreateExotelPhoneNumberRequest,
    CreateSipTrunkPhoneNumberRequest,
]
# TypeAdapter for runtime validation of CreatePhoneNumbersRequestBody
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

CreatePhoneNumbersRequestBody_adapter = TypeAdapter(CreatePhoneNumbersRequestBody)
