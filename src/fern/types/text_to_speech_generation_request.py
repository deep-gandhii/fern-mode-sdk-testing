from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .eleven_flash_v_25_request import ElevenFlashV25Request
from .eleven_multilingual_v_2_request import ElevenMultilingualV2Request
from .eleven_v_3_request import ElevenV3Request


# fernMode variant type for a shared-component member of TextToSpeechGenerationRequest
class TextToSpeechGenerationRequest_ElevenFlashV2_5(ElevenFlashV25Request):
    pass


# fernMode variant type for a shared-component member of TextToSpeechGenerationRequest
class TextToSpeechGenerationRequest_ElevenMultilingualV2(ElevenMultilingualV2Request):
    pass


# fernMode variant type for a shared-component member of TextToSpeechGenerationRequest
class TextToSpeechGenerationRequest_ElevenV3(ElevenV3Request):
    pass


# Union type for TextToSpeechGenerationRequest
# Pydantic will attempt to validate against each type in order
TextToSpeechGenerationRequest = Union[
    ElevenFlashV25Request, ElevenMultilingualV2Request, ElevenV3Request
]
# TypeAdapter for runtime validation of TextToSpeechGenerationRequest
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TextToSpeechGenerationRequest_adapter = TypeAdapter(TextToSpeechGenerationRequest)
