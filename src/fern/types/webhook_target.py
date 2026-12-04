from __future__ import annotations
from typing import Union
from typing import Any
from typing import Annotated
from pydantic import TypeAdapter
from .webhook_target_all import WebhookTargetAll
from .webhook_target_ids import WebhookTargetIds


# fernMode variant type for a shared-component member of WebhookTarget
class WebhookTarget_All(WebhookTargetAll):
    pass


# fernMode variant type for a shared-component member of WebhookTarget
class WebhookTarget_Ids(WebhookTargetIds):
    pass


# Union type for WebhookTarget
# Pydantic will attempt to validate against each type in order
WebhookTarget = Union[WebhookTargetAll, WebhookTargetIds]
# TypeAdapter for runtime validation of WebhookTarget
# This allows validation of Union types which are not directly instantiable
from pydantic import TypeAdapter

WebhookTarget_adapter = TypeAdapter(WebhookTarget)
