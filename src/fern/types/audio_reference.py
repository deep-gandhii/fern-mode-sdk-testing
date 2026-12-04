from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .generation_reference import GenerationReference
from .static_asset_reference import StaticAssetReference
from .inline_audio_reference import InlineAudioReference


# fernMode variant type for a shared-component member of AudioReference
class AudioReference_Generation(GenerationReference):
    pass


# fernMode variant type for a shared-component member of AudioReference
class AudioReference_Asset(StaticAssetReference):
    pass


# fernMode variant type for a shared-component member of AudioReference
class AudioReference_InlineBase64(InlineAudioReference):
    pass


# Union type for AudioReference
# Pydantic will attempt to validate against each type in order
AudioReference = Union[GenerationReference, StaticAssetReference, InlineAudioReference]
# TypeAdapter for runtime validation of AudioReference
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

AudioReference_adapter = TypeAdapter(AudioReference)
