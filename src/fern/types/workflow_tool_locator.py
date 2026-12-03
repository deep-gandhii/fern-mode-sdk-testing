from __future__ import annotations
from typing import Union
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from typing import Dict
from .utils.base_model import BaseModel
from .constant_schema_override import ConstantSchemaOverride
from .dynamic_variable_schema_override import DynamicVariableSchemaOverride
from .llm_schema_override import LlmSchemaOverride
from .omit_schema_override import OmitSchemaOverride


# fernMode variant type for a shared-component member of WorkflowToolLocatorSchemaOverridesValue
class WorkflowToolLocatorSchemaOverridesValue_Constant(ConstantSchemaOverride):
    pass


# fernMode variant type for a shared-component member of WorkflowToolLocatorSchemaOverridesValue
class WorkflowToolLocatorSchemaOverridesValue_DynamicVariable(
    DynamicVariableSchemaOverride
):
    pass


# fernMode variant type for a shared-component member of WorkflowToolLocatorSchemaOverridesValue
class WorkflowToolLocatorSchemaOverridesValue_Llm(LlmSchemaOverride):
    pass


# fernMode variant type for a shared-component member of WorkflowToolLocatorSchemaOverridesValue
class WorkflowToolLocatorSchemaOverridesValue_Omit(OmitSchemaOverride):
    pass


# Union type for WorkflowToolLocatorSchemaOverridesValue
# Pydantic will attempt to validate against each type in order
WorkflowToolLocatorSchemaOverridesValue = Union[
    ConstantSchemaOverride,
    DynamicVariableSchemaOverride,
    LlmSchemaOverride,
    OmitSchemaOverride,
]
# TypeAdapter for runtime validation of WorkflowToolLocatorSchemaOverridesValue
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

WorkflowToolLocatorSchemaOverridesValue_adapter = TypeAdapter(
    WorkflowToolLocatorSchemaOverridesValue
)


class WorkflowToolLocator(BaseModel):
    """WorkflowToolLocator

    :param tool_id: tool_id
    :type tool_id: str
    :param schema_overrides: Per-node parameter overrides applied on top of the tool's own configuration. Keys are dotted parameter paths (webhook tools prefix keys with path_params./query_params./request_body.). These take precedence over any overrides already defined on the tool itself., defaults to None
    :type schema_overrides: Dict[str, WorkflowToolLocatorSchemaOverridesValue], optional
    """

    tool_id: str
    schema_overrides: Optional[Dict[str, WorkflowToolLocatorSchemaOverridesValue]] = (
        Field(
            default=None,
            description="Per-node parameter overrides applied on top of the tool's own configuration. Keys are dotted parameter paths (webhook tools prefix keys with path_params./query_params./request_body.). These take precedence over any overrides already defined on the tool itself.",
        )
    )
