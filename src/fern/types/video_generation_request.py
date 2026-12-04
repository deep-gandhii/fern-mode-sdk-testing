from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .creatify_aurora_request import CreatifyAuroraRequest
from .creatify_aurora_2_request import CreatifyAurora2Request
from .veo_31_request import Veo31Request
from .veo_31_fast_request import Veo31FastRequest
from .bytedance_seedance_2_request import BytedanceSeedance2Request
from .bytedance_seedance_2_fast_request import BytedanceSeedance2FastRequest
from .bytedance_seedance_2_mini_request import BytedanceSeedance2MiniRequest
from .bytedance_seedance_25_request import BytedanceSeedance25Request


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_CreatifyAurora(CreatifyAuroraRequest):
    pass


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_CreatifyAurora_2(CreatifyAurora2Request):
    pass


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_Veo_3_1Generate_001(Veo31Request):
    pass


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_Veo_3_1FastGenerate_001(Veo31FastRequest):
    pass


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_BytedanceSeedanceV2(BytedanceSeedance2Request):
    pass


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_BytedanceSeedanceV2Fast(BytedanceSeedance2FastRequest):
    pass


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_BytedanceSeedanceV2Mini(BytedanceSeedance2MiniRequest):
    pass


# fernMode variant type for a shared-component member of VideoGenerationRequest
class VideoGenerationRequest_BytedanceSeedanceV2_5(BytedanceSeedance25Request):
    pass


# Union type for VideoGenerationRequest
# Pydantic will attempt to validate against each type in order
VideoGenerationRequest = Union[
    CreatifyAuroraRequest,
    CreatifyAurora2Request,
    Veo31Request,
    Veo31FastRequest,
    BytedanceSeedance2Request,
    BytedanceSeedance2FastRequest,
    BytedanceSeedance2MiniRequest,
    BytedanceSeedance25Request,
]
# TypeAdapter for runtime validation of VideoGenerationRequest
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

VideoGenerationRequest_adapter = TypeAdapter(VideoGenerationRequest)
