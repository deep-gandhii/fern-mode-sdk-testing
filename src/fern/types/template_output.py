from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from typing import TYPE_CHECKING
from .template_image_output import TemplateImageOutput
from .template_video_output import TemplateVideoOutput
from .template_audio_output import TemplateAudioOutput
from .template_string_output import TemplateStringOutput
from .template_integer_output import TemplateIntegerOutput
from .template_number_output import TemplateNumberOutput
from .template_boolean_output import TemplateBooleanOutput
from .template_array_output import TemplateArrayOutput
from .template_object_output import TemplateObjectOutput


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Image(TemplateImageOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Video(TemplateVideoOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Audio(TemplateAudioOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_String(TemplateStringOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Integer(TemplateIntegerOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Number(TemplateNumberOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Boolean(TemplateBooleanOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Array(TemplateArrayOutput):
    pass


# fernMode variant type for a shared-component member of TemplateOutput
class TemplateOutput_Object(TemplateObjectOutput):
    pass


# Union type for TemplateOutput
# Pydantic will attempt to validate against each type in order
TemplateOutput = Union[
    TemplateImageOutput,
    TemplateVideoOutput,
    TemplateAudioOutput,
    TemplateStringOutput,
    TemplateIntegerOutput,
    TemplateNumberOutput,
    TemplateBooleanOutput,
    TemplateArrayOutput,
    TemplateObjectOutput,
]
# TypeAdapter for runtime validation of TemplateOutput
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TemplateOutput_adapter = TypeAdapter(TemplateOutput)


from . import _complete_models

_complete_models(
    TemplateOutput_Image,
    TemplateOutput_Video,
    TemplateOutput_Audio,
    TemplateOutput_String,
    TemplateOutput_Integer,
    TemplateOutput_Number,
    TemplateOutput_Boolean,
    TemplateOutput_Array,
    TemplateOutput_Object,
)
