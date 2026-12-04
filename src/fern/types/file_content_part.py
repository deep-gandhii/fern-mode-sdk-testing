from __future__ import annotations
import typing
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .base_64_file_source import Base64FileSource
from .file_id_source import FileIdSource

FileContentPartType = typing.Union[typing.Literal["file"], typing.Any]


# fernMode variant type for a shared-component member of FileContentPartSource
class FileContentPartSource_Base64(Base64FileSource):
    pass


# fernMode variant type for a shared-component member of FileContentPartSource
class FileContentPartSource_FileId(FileIdSource):
    pass


# Union type for FileContentPartSource
# Pydantic will attempt to validate against each type in order
FileContentPartSource = Union[Base64FileSource, FileIdSource]
# TypeAdapter for runtime validation of FileContentPartSource
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

FileContentPartSource_adapter = TypeAdapter(FileContentPartSource)


class FileContentPart(BaseModel):
    """FileContentPart

    :param type: type
    :type type: FileContentPartType
    :param source: source
    :type source: FileContentPartSource
    """

    type: FileContentPartType = Field(default="file")
    source: FileContentPartSource
