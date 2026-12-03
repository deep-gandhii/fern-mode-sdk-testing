from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .get_knowledge_base_url_response_model import GetKnowledgeBaseUrlResponseModel
from .get_knowledge_base_file_response_model import GetKnowledgeBaseFileResponseModel
from .get_knowledge_base_text_response_model import GetKnowledgeBaseTextResponseModel
from .get_knowledge_base_folder_response_model import (
    GetKnowledgeBaseFolderResponseModel,
)


# fernMode variant type for a shared-component member of UpdateDocumentsResponse
class UpdateDocumentsResponse_Url(GetKnowledgeBaseUrlResponseModel):
    pass


# fernMode variant type for a shared-component member of UpdateDocumentsResponse
class UpdateDocumentsResponse_File(GetKnowledgeBaseFileResponseModel):
    pass


# fernMode variant type for a shared-component member of UpdateDocumentsResponse
class UpdateDocumentsResponse_Text(GetKnowledgeBaseTextResponseModel):
    pass


# fernMode variant type for a shared-component member of UpdateDocumentsResponse
class UpdateDocumentsResponse_Folder(GetKnowledgeBaseFolderResponseModel):
    pass


# Union type for UpdateDocumentsResponse
# Pydantic will attempt to validate against each type in order
UpdateDocumentsResponse = Union[
    GetKnowledgeBaseUrlResponseModel,
    GetKnowledgeBaseFileResponseModel,
    GetKnowledgeBaseTextResponseModel,
    GetKnowledgeBaseFolderResponseModel,
]
# TypeAdapter for runtime validation of UpdateDocumentsResponse
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

UpdateDocumentsResponse_adapter = TypeAdapter(UpdateDocumentsResponse)
