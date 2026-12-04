from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .get_response_unit_test_response_model import GetResponseUnitTestResponseModel
from .get_tool_call_unit_test_response_model import GetToolCallUnitTestResponseModel
from .get_simulation_test_response_model import GetSimulationTestResponseModel


# fernMode variant type for a shared-component member of GetTestsResponse
class GetTestsResponse_Llm(GetResponseUnitTestResponseModel):
    pass


# fernMode variant type for a shared-component member of GetTestsResponse
class GetTestsResponse_Tool(GetToolCallUnitTestResponseModel):
    pass


# fernMode variant type for a shared-component member of GetTestsResponse
class GetTestsResponse_Simulation(GetSimulationTestResponseModel):
    pass


# Union type for GetTestsResponse
# Pydantic will attempt to validate against each type in order
GetTestsResponse = Union[
    GetResponseUnitTestResponseModel,
    GetToolCallUnitTestResponseModel,
    GetSimulationTestResponseModel,
]
# TypeAdapter for runtime validation of GetTestsResponse
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

GetTestsResponse_adapter = TypeAdapter(GetTestsResponse)
