pub use crate::prelude::*;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq, Hash)]
pub struct KeytermsUpdateRejected {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub message_type: Option<KeytermsUpdateRejectedMessageType>,
    pub reason: Reason,
    pub detail: String,
}

impl KeytermsUpdateRejected {
    pub fn builder() -> KeytermsUpdateRejectedBuilder {
        <KeytermsUpdateRejectedBuilder as Default>::default()
    }
}

#[derive(Clone, PartialEq, Default, Debug)]
#[non_exhaustive]
pub struct KeytermsUpdateRejectedBuilder {
    message_type: Option<KeytermsUpdateRejectedMessageType>,
    reason: Option<Reason>,
    detail: Option<String>,
}

impl KeytermsUpdateRejectedBuilder {
    pub fn message_type(mut self, value: KeytermsUpdateRejectedMessageType) -> Self {
        self.message_type = Some(value);
        self
    }

    pub fn reason(mut self, value: Reason) -> Self {
        self.reason = Some(value);
        self
    }

    pub fn detail(mut self, value: impl Into<String>) -> Self {
        self.detail = Some(value.into());
        self
    }

    /// Consumes the builder and constructs a [`KeytermsUpdateRejected`].
    /// This method will fail if any of the following fields are not set:
    /// - [`reason`](KeytermsUpdateRejectedBuilder::reason)
    /// - [`detail`](KeytermsUpdateRejectedBuilder::detail)
    pub fn build(self) -> Result<KeytermsUpdateRejected, BuildError> {
        Ok(KeytermsUpdateRejected {
            message_type: self.message_type,
            reason: self
                .reason
                .ok_or_else(|| BuildError::missing_field("reason"))?,
            detail: self
                .detail
                .ok_or_else(|| BuildError::missing_field("detail"))?,
        })
    }
}
