from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .generation_reference import GenerationReference
from .static_asset_reference import StaticAssetReference
from .inline_video_reference import InlineVideoReference


# fernMode variant type for a shared-component member of VideoReference
class VideoReference_Generation(GenerationReference):
    pass


# fernMode variant type for a shared-component member of VideoReference
class VideoReference_Asset(StaticAssetReference):
    pass


# fernMode variant type for a shared-component member of VideoReference
class VideoReference_InlineBase64(InlineVideoReference):
    pass


# Union type for VideoReference
# Pydantic will attempt to validate against each type in order
VideoReference = Union[GenerationReference, StaticAssetReference, InlineVideoReference]
# TypeAdapter for runtime validation of VideoReference
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

VideoReference_adapter = TypeAdapter(VideoReference)
