from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .create_string_environment_variable_request import (
    CreateStringEnvironmentVariableRequest,
)
from .create_secret_environment_variable_request import (
    CreateSecretEnvironmentVariableRequest,
)
from .create_auth_connection_environment_variable_request import (
    CreateAuthConnectionEnvironmentVariableRequest,
)


# fernMode variant type for a shared-component member of CreateEnvironmentVariablesRequestBody
class CreateEnvironmentVariablesRequestBody_String(
    CreateStringEnvironmentVariableRequest
):
    pass


# fernMode variant type for a shared-component member of CreateEnvironmentVariablesRequestBody
class CreateEnvironmentVariablesRequestBody_Secret(
    CreateSecretEnvironmentVariableRequest
):
    pass


# fernMode variant type for a shared-component member of CreateEnvironmentVariablesRequestBody
class CreateEnvironmentVariablesRequestBody_AuthConnection(
    CreateAuthConnectionEnvironmentVariableRequest
):
    pass


# Union type for CreateEnvironmentVariablesRequestBody
# Pydantic will attempt to validate against each type in order
CreateEnvironmentVariablesRequestBody = Union[
    CreateStringEnvironmentVariableRequest,
    CreateSecretEnvironmentVariableRequest,
    CreateAuthConnectionEnvironmentVariableRequest,
]
# TypeAdapter for runtime validation of CreateEnvironmentVariablesRequestBody
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

CreateEnvironmentVariablesRequestBody_adapter = TypeAdapter(
    CreateEnvironmentVariablesRequestBody
)
