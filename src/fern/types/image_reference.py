from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .generation_reference import GenerationReference
from .static_asset_reference import StaticAssetReference
from .inline_image_reference import InlineImageReference


# fernMode variant type for a shared-component member of ImageReference
class ImageReference_Generation(GenerationReference):
    pass


# fernMode variant type for a shared-component member of ImageReference
class ImageReference_Asset(StaticAssetReference):
    pass


# fernMode variant type for a shared-component member of ImageReference
class ImageReference_InlineBase64(InlineImageReference):
    pass


# Union type for ImageReference
# Pydantic will attempt to validate against each type in order
ImageReference = Union[GenerationReference, StaticAssetReference, InlineImageReference]
# TypeAdapter for runtime validation of ImageReference
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ImageReference_adapter = TypeAdapter(ImageReference)
