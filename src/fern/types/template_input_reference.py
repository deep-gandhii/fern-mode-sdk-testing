from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .generation_reference import GenerationReference
from .static_asset_reference import StaticAssetReference
from .voice_reference import VoiceReference
from .inline_base_64_reference import InlineBase64Reference


# fernMode variant type for a shared-component member of TemplateInputReference
class TemplateInputReference_Generation(GenerationReference):
    pass


# fernMode variant type for a shared-component member of TemplateInputReference
class TemplateInputReference_Asset(StaticAssetReference):
    pass


# fernMode variant type for a shared-component member of TemplateInputReference
class TemplateInputReference_Voice(VoiceReference):
    pass


# fernMode variant type for a shared-component member of TemplateInputReference
class TemplateInputReference_InlineBase64(InlineBase64Reference):
    pass


# Union type for TemplateInputReference
# Pydantic will attempt to validate against each type in order
TemplateInputReference = Union[
    GenerationReference, StaticAssetReference, VoiceReference, InlineBase64Reference
]
# TypeAdapter for runtime validation of TemplateInputReference
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TemplateInputReference_adapter = TypeAdapter(TemplateInputReference)
