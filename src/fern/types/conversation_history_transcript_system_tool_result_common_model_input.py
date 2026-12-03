from __future__ import annotations
import typing
from typing import Union
from typing import List
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .dynamic_variable_update_common_model import DynamicVariableUpdateCommonModel
from .end_call_tool_result_model import EndCallToolResultModel
from .language_detection_tool_result_model import LanguageDetectionToolResultModel
from .transfer_to_agent_tool_result_success_model_input import (
    TransferToAgentToolResultSuccessModelInput,
)
from .transfer_to_agent_tool_result_error_model import (
    TransferToAgentToolResultErrorModel,
)
from .transfer_to_number_result_twilio_success_model import (
    TransferToNumberResultTwilioSuccessModel,
)
from .transfer_to_number_result_sip_success_model import (
    TransferToNumberResultSipSuccessModel,
)
from .transfer_to_number_result_exotel_success_model import (
    TransferToNumberResultExotelSuccessModel,
)
from .transfer_to_number_result_amazon_connect_success_model import (
    TransferToNumberResultAmazonConnectSuccessModel,
)
from .transfer_to_number_result_error_model import TransferToNumberResultErrorModel
from .skip_turn_tool_response_model import SkipTurnToolResponseModel
from .play_dtmf_result_success_model import PlayDtmfResultSuccessModel
from .play_dtmf_result_error_model import PlayDtmfResultErrorModel
from .voice_mail_detection_result_success_model import (
    VoiceMailDetectionResultSuccessModel,
)
from .test_tool_result_model import TestToolResultModel
from .knowledge_base_rag_tool_result_model import KnowledgeBaseRagToolResultModel
from .knowledge_base_tool_result_model import KnowledgeBaseToolResultModel
from .start_procedure_tool_result_success_model import (
    StartProcedureToolResultSuccessModel,
)
from .start_procedure_tool_result_error_model import StartProcedureToolResultErrorModel
from .end_procedure_tool_result_success_model import EndProcedureToolResultSuccessModel
from .end_procedure_tool_result_error_model import EndProcedureToolResultErrorModel
from .dummy_tool_result_model import DummyToolResultModel

ConversationHistoryTranscriptSystemToolResultCommonModelInputType = typing.Union[
    typing.Literal["system"], typing.Any
]


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_EndCallSuccess(
    EndCallToolResultModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_LanguageDetectionSuccess(
    LanguageDetectionToolResultModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TransferToAgentSuccess(
    TransferToAgentToolResultSuccessModelInput
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TransferToAgentError(
    TransferToAgentToolResultErrorModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TransferToNumberTwilioSuccess(
    TransferToNumberResultTwilioSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TransferToNumberSipSuccess(
    TransferToNumberResultSipSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TransferToNumberExotelSuccess(
    TransferToNumberResultExotelSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TransferToNumberAmazonConnectSuccess(
    TransferToNumberResultAmazonConnectSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TransferToNumberError(
    TransferToNumberResultErrorModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_SkipTurnSuccess(
    SkipTurnToolResponseModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_PlayDtmfSuccess(
    PlayDtmfResultSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_PlayDtmfError(
    PlayDtmfResultErrorModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_VoicemailDetectionSuccess(
    VoiceMailDetectionResultSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_TestingToolResult(
    TestToolResultModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_KnowledgeBaseRagSuccess(
    KnowledgeBaseRagToolResultModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_KnowledgeBaseSuccess(
    KnowledgeBaseToolResultModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_StartProcedureSuccess(
    StartProcedureToolResultSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_StartProcedureError(
    StartProcedureToolResultErrorModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_EndProcedureSuccess(
    EndProcedureToolResultSuccessModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_EndProcedureError(
    EndProcedureToolResultErrorModel
):
    pass


# fernMode variant type for a shared-component member of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
class ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_Dummy(
    DummyToolResultModel
):
    pass


# Union type for ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
# Pydantic will attempt to validate against each type in order
ConversationHistoryTranscriptSystemToolResultCommonModelInputResult = Union[
    EndCallToolResultModel,
    LanguageDetectionToolResultModel,
    TransferToAgentToolResultSuccessModelInput,
    TransferToAgentToolResultErrorModel,
    TransferToNumberResultTwilioSuccessModel,
    TransferToNumberResultSipSuccessModel,
    TransferToNumberResultExotelSuccessModel,
    TransferToNumberResultAmazonConnectSuccessModel,
    TransferToNumberResultErrorModel,
    SkipTurnToolResponseModel,
    PlayDtmfResultSuccessModel,
    PlayDtmfResultErrorModel,
    VoiceMailDetectionResultSuccessModel,
    TestToolResultModel,
    KnowledgeBaseRagToolResultModel,
    KnowledgeBaseToolResultModel,
    StartProcedureToolResultSuccessModel,
    StartProcedureToolResultErrorModel,
    EndProcedureToolResultSuccessModel,
    EndProcedureToolResultErrorModel,
    DummyToolResultModel,
]
# TypeAdapter for runtime validation of ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

ConversationHistoryTranscriptSystemToolResultCommonModelInputResult_adapter = (
    TypeAdapter(ConversationHistoryTranscriptSystemToolResultCommonModelInputResult)
)


class ConversationHistoryTranscriptSystemToolResultCommonModelInput(BaseModel):
    """ConversationHistoryTranscriptSystemToolResultCommonModelInput

    :param request_id: request_id
    :type request_id: str
    :param tool_name: tool_name
    :type tool_name: str
    :param tool_id: ID of the tool that produced this result: a workspace tool ID, 'mcp:<server_id>:<tool_name>' for MCP tools, or '__system_<tool_name>' for system tools. Not set for conversations recorded before tool IDs were tracked., defaults to None
    :type tool_id: str, optional
    :param result_value: result_value
    :type result_value: str
    :param is_error: is_error
    :type is_error: bool
    :param is_blocked: is_blocked, defaults to None
    :type is_blocked: bool, optional
    :param tool_has_been_called: tool_has_been_called
    :type tool_has_been_called: bool
    :param tool_latency_secs: tool_latency_secs, defaults to None
    :type tool_latency_secs: float, optional
    :param error_type: error_type, defaults to None
    :type error_type: str, optional
    :param raw_error_message: raw_error_message, defaults to None
    :type raw_error_message: str, optional
    :param dynamic_variable_updates: dynamic_variable_updates, defaults to None
    :type dynamic_variable_updates: List[DynamicVariableUpdateCommonModel], optional
    :param type: type
    :type type: ConversationHistoryTranscriptSystemToolResultCommonModelInputType
    :param result: result, defaults to None
    :type result: ConversationHistoryTranscriptSystemToolResultCommonModelInputResult, optional
    """

    request_id: str
    tool_name: str
    tool_id: Optional[str] = Field(
        default=None,
        description="ID of the tool that produced this result: a workspace tool ID, 'mcp:<server_id>:<tool_name>' for MCP tools, or '__system_<tool_name>' for system tools. Not set for conversations recorded before tool IDs were tracked.",
    )
    result_value: str
    is_error: bool
    is_blocked: Optional[bool] = Field(default=None)
    tool_has_been_called: bool
    tool_latency_secs: Optional[float] = Field(default=None)
    error_type: Optional[str] = Field(default=None)
    raw_error_message: Optional[str] = Field(default=None)
    dynamic_variable_updates: Optional[List[DynamicVariableUpdateCommonModel]] = Field(
        default=None
    )
    type: ConversationHistoryTranscriptSystemToolResultCommonModelInputType = Field(
        default="system"
    )
    result: Optional[
        ConversationHistoryTranscriptSystemToolResultCommonModelInputResult
    ] = Field(default=None)
