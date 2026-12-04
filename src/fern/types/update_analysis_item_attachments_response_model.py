from __future__ import annotations
from typing import Union
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .batch_success_response_model_analysis_item_attachment_result_data import (
    BatchSuccessResponseModelAnalysisItemAttachmentResultData,
)
from .batch_failure_response_model import BatchFailureResponseModel


# fernMode variant type for a shared-component member of UpdateAnalysisItemAttachmentsResponseModelResultsItem
class UpdateAnalysisItemAttachmentsResponseModelResultsItem_Success(
    BatchSuccessResponseModelAnalysisItemAttachmentResultData
):
    pass


# fernMode variant type for a shared-component member of UpdateAnalysisItemAttachmentsResponseModelResultsItem
class UpdateAnalysisItemAttachmentsResponseModelResultsItem_Failure(
    BatchFailureResponseModel
):
    pass


# Union type for UpdateAnalysisItemAttachmentsResponseModelResultsItem
# Pydantic will attempt to validate against each type in order
UpdateAnalysisItemAttachmentsResponseModelResultsItem = Union[
    BatchSuccessResponseModelAnalysisItemAttachmentResultData, BatchFailureResponseModel
]
# TypeAdapter for runtime validation of UpdateAnalysisItemAttachmentsResponseModelResultsItem
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

UpdateAnalysisItemAttachmentsResponseModelResultsItem_adapter = TypeAdapter(
    UpdateAnalysisItemAttachmentsResponseModelResultsItem
)


class UpdateAnalysisItemAttachmentsResponseModel(BaseModel):
    """UpdateAnalysisItemAttachmentsResponseModel

    :param results: results
    :type results: List[UpdateAnalysisItemAttachmentsResponseModelResultsItem]
    """

    results: List[UpdateAnalysisItemAttachmentsResponseModelResultsItem]
