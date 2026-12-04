from __future__ import annotations
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .utils.base_model import BaseModel
from .guardrail_type import GuardrailType
from .guardrail_execution_mode import GuardrailExecutionMode
from .guardrail_llm_verdict import GuardrailLlmVerdict
from .guardrail_classifier_verdict import GuardrailClassifierVerdict
from .guardrail_unknown_verdict import GuardrailUnknownVerdict


# fernMode variant type for a shared-component member of TriggeredGuardrailCommonModelGuardrailDetails
class TriggeredGuardrailCommonModelGuardrailDetails_Llm(GuardrailLlmVerdict):
    pass


# fernMode variant type for a shared-component member of TriggeredGuardrailCommonModelGuardrailDetails
class TriggeredGuardrailCommonModelGuardrailDetails_Classifier(
    GuardrailClassifierVerdict
):
    pass


# fernMode variant type for a shared-component member of TriggeredGuardrailCommonModelGuardrailDetails
class TriggeredGuardrailCommonModelGuardrailDetails_Unknown(GuardrailUnknownVerdict):
    pass


# Union type for TriggeredGuardrailCommonModelGuardrailDetails
# Pydantic will attempt to validate against each type in order
TriggeredGuardrailCommonModelGuardrailDetails = Union[
    GuardrailLlmVerdict, GuardrailClassifierVerdict, GuardrailUnknownVerdict
]
# TypeAdapter for runtime validation of TriggeredGuardrailCommonModelGuardrailDetails
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

TriggeredGuardrailCommonModelGuardrailDetails_adapter = TypeAdapter(
    TriggeredGuardrailCommonModelGuardrailDetails
)


class TriggeredGuardrailCommonModel(BaseModel):
    """TriggeredGuardrailCommonModel

    :param guardrail_type: guardrail_type
    :type guardrail_type: GuardrailType
    :param guardrail_name: guardrail_name, defaults to None
    :type guardrail_name: str, optional
    :param execution_mode: `blocking` if the agent's response waited for the guardrail, `streaming` if the guardrail ran while the response was sent., defaults to None
    :type execution_mode: GuardrailExecutionMode, optional
    :param guardrail_details: Why the guardrail triggered: the LLM's rationale for custom guardrails, or the score and threshold for moderation and content guardrails., defaults to None
    :type guardrail_details: TriggeredGuardrailCommonModelGuardrailDetails, optional
    """

    guardrail_type: GuardrailType
    guardrail_name: Optional[str] = Field(default=None)
    execution_mode: Optional[GuardrailExecutionMode] = Field(
        default=None,
        description="`blocking` if the agent's response waited for the guardrail, `streaming` if the guardrail ran while the response was sent.",
    )
    guardrail_details: Optional[TriggeredGuardrailCommonModelGuardrailDetails] = Field(
        default=None,
        description="Why the guardrail triggered: the LLM's rationale for custom guardrails, or the score and threshold for moderation and content guardrails.",
    )
