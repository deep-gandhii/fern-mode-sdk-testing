from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .user_evaluation_analysis_item import UserEvaluationAnalysisItem
from .user_data_collection_analysis_item_input import (
    UserDataCollectionAnalysisItemInput,
)


# fernMode variant type for a shared-component member of UpdateAnalysisItemsRequestBody
class UpdateAnalysisItemsRequestBody_Evaluation(UserEvaluationAnalysisItem):
    pass


# fernMode variant type for a shared-component member of UpdateAnalysisItemsRequestBody
class UpdateAnalysisItemsRequestBody_DataCollection(
    UserDataCollectionAnalysisItemInput
):
    pass


# Union type for UpdateAnalysisItemsRequestBody
# Pydantic will attempt to validate against each type in order
UpdateAnalysisItemsRequestBody = Union[
    UserEvaluationAnalysisItem, UserDataCollectionAnalysisItemInput
]
# TypeAdapter for runtime validation of UpdateAnalysisItemsRequestBody
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

UpdateAnalysisItemsRequestBody_adapter = TypeAdapter(UpdateAnalysisItemsRequestBody)
