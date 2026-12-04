from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .gpt_image_1_request import GptImage1Request
from .gpt_image_15_request import GptImage15Request
from .gpt_image_2_request import GptImage2Request
from .gpt_image_25_sunburst_request import GptImage25SunburstRequest
from .gpt_image_25_flare_request import GptImage25FlareRequest
from .gpt_image_26_sunburst_request import GptImage26SunburstRequest
from .gpt_image_26_flare_request import GptImage26FlareRequest
from .gemini_25_flash_image_request import Gemini25FlashImageRequest
from .gemini_3_pro_image_request import Gemini3ProImageRequest
from .gemini_31_flash_image_request import Gemini31FlashImageRequest
from .gemini_31_flash_lite_image_request import Gemini31FlashLiteImageRequest
from .bytedance_seedream_5_lite_request import BytedanceSeedream5LiteRequest
from .bytedance_seedream_5_pro_request import BytedanceSeedream5ProRequest


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_GptImage_1(GptImage1Request):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_GptImage_1_5(GptImage15Request):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_GptImage_2(GptImage2Request):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_GptImage_2_5Sunburst(GptImage25SunburstRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_GptImage_2_5Flare(GptImage25FlareRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_GptImage_2_6Sunburst(GptImage26SunburstRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_GptImage_2_6Flare(GptImage26FlareRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_Gemini_2_5FlashImage(Gemini25FlashImageRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_Gemini_3ProImage(Gemini3ProImageRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_Gemini_3_1FlashImage(Gemini31FlashImageRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_Gemini_3_1FlashLiteImage(Gemini31FlashLiteImageRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_BytedanceSeedream_5Lite(BytedanceSeedream5LiteRequest):
    pass


# fernMode variant type for a shared-component member of ImageGenerationRequest
class ImageGenerationRequest_BytedanceSeedream_5Pro(BytedanceSeedream5ProRequest):
    pass


# Union type for ImageGenerationRequest
# Pydantic will attempt to validate against each type in order
ImageGenerationRequest = Union[
    GptImage1Request,
    GptImage15Request,
    GptImage2Request,
    GptImage25SunburstRequest,
    GptImage25FlareRequest,
    GptImage26SunburstRequest,
    GptImage26FlareRequest,
    Gemini25FlashImageRequest,
    Gemini3ProImageRequest,
    Gemini31FlashImageRequest,
    Gemini31FlashLiteImageRequest,
    BytedanceSeedream5LiteRequest,
    BytedanceSeedream5ProRequest,
]
# TypeAdapter for runtime validation of ImageGenerationRequest
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ImageGenerationRequest_adapter = TypeAdapter(ImageGenerationRequest)
