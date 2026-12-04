from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from typing import TYPE_CHECKING
from .string_schema import StringSchema
from .number_schema import NumberSchema
from .integer_schema import IntegerSchema
from .boolean_schema import BooleanSchema
from .image_schema import ImageSchema
from .video_schema import VideoSchema
from .audio_schema import AudioSchema
from .voice_schema import VoiceSchema
from .object_schema import ObjectSchema
from .array_schema import ArraySchema


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_String(StringSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Number(NumberSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Integer(IntegerSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Boolean(BooleanSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Image(ImageSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Video(VideoSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Audio(AudioSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Voice(VoiceSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Object(ObjectSchema):
    pass


# fernMode variant type for a shared-component member of ContentSchema
class ContentSchema_Array(ArraySchema):
    pass


# Union type for ContentSchema
# Pydantic will attempt to validate against each type in order
ContentSchema = Union[
    StringSchema,
    NumberSchema,
    IntegerSchema,
    BooleanSchema,
    ImageSchema,
    VideoSchema,
    AudioSchema,
    VoiceSchema,
    ObjectSchema,
    ArraySchema,
]
# TypeAdapter for runtime validation of ContentSchema
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ContentSchema_adapter = TypeAdapter(ContentSchema)


from . import _complete_models

_complete_models(
    ContentSchema_String,
    ContentSchema_Number,
    ContentSchema_Integer,
    ContentSchema_Boolean,
    ContentSchema_Image,
    ContentSchema_Video,
    ContentSchema_Audio,
    ContentSchema_Voice,
    ContentSchema_Object,
    ContentSchema_Array,
)
