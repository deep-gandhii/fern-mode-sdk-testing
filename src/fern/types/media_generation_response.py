from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .media_generation_in_progress_response import MediaGenerationInProgressResponse
from .media_generation_completed_response import MediaGenerationCompletedResponse
from .media_generation_failed_response import MediaGenerationFailedResponse


# fernMode variant type for a shared-component member of MediaGenerationResponse
class MediaGenerationResponse_Pending(MediaGenerationInProgressResponse):
    pass


# fernMode variant type for a shared-component member of MediaGenerationResponse
class MediaGenerationResponse_Completed(MediaGenerationCompletedResponse):
    pass


# fernMode variant type for a shared-component member of MediaGenerationResponse
class MediaGenerationResponse_Failed(MediaGenerationFailedResponse):
    pass


# Union type for MediaGenerationResponse
# Pydantic will attempt to validate against each type in order
MediaGenerationResponse = Union[
    MediaGenerationInProgressResponse,
    MediaGenerationCompletedResponse,
    MediaGenerationFailedResponse,
]
# TypeAdapter for runtime validation of MediaGenerationResponse
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

MediaGenerationResponse_adapter = TypeAdapter(MediaGenerationResponse)
