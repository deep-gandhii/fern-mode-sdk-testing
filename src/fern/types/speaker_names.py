from __future__ import annotations
import typing
from pydantic import Field
from typing import Optional
from typing import Any
from typing import Dict
from .utils.base_model import BaseModel

SpeakerNamesMessageType = typing.Union[typing.Literal["speaker_names"], typing.Any]


class SpeakerNames(BaseModel):
    """With infer_speaker_names, the names inferred so far for diarized speakers, keyed by speaker_id. Sent in full each time a speaker is named or a merge changes the names.

    :param message_type: message_type, defaults to None
    :type message_type: SpeakerNamesMessageType, optional
    :param speaker_names: speaker_names
    :type speaker_names: Dict[str, str]
    """

    message_type: Optional[SpeakerNamesMessageType] = Field(default=None)
    speaker_names: Dict[str, str]
