package types

import (
	"encoding/json"
	"github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	"github.com/deep-gandhii/fern-mode-sdk-testing/internal/unmarshal"
)

type KeytermsUpdated struct {
	MessageType     *string `json:"message_type,omitempty" xml:"message_type,omitempty"`
	KeytermCount    int     `json:"keyterm_count" xml:"keyterm_count" required:"true"`
	extraProperties map[string]interface{}
}

func (k *KeytermsUpdated) GetMessageType() (value *string) {
	if k == nil {
		return
	}
	return k.MessageType
}

func (k *KeytermsUpdated) GetKeytermCount() (value int) {
	if k == nil {
		return
	}
	return k.KeytermCount
}

func (k *KeytermsUpdated) SetMessageType(messageType *string) {
	k.MessageType = messageType
}

func (k *KeytermsUpdated) SetKeytermCount(keytermCount int) {
	k.KeytermCount = keytermCount
}

func (k *KeytermsUpdated) GetExtraProperties() map[string]interface{} {
	if k == nil {
		return nil
	}
	return k.extraProperties
}

func (k KeytermsUpdated) String() string {
	jsonData, err := json.MarshalIndent(k, "", "  ")
	if err != nil {
		return "error converting struct: KeytermsUpdated to string"
	}
	return string(jsonData)
}

func (k *KeytermsUpdated) UnmarshalJSON(data []byte) error {
	if err := unmarshal.ValidateRequiredJSONKeys(data, k); err != nil {
		return err
	}
	type alias KeytermsUpdated
	var tmp alias
	if err := json.Unmarshal(data, &tmp); err != nil {
		return err
	}
	*k = KeytermsUpdated(tmp)
	extraProperties, err := internal.ExtractExtraProperties(data, *k)
	if err != nil {
		return err
	}
	k.extraProperties = extraProperties
	return nil
}

func (k *KeytermsUpdated) MarshalJSON() ([]byte, error) {
	type embed KeytermsUpdated
	var marshaler = struct {
		embed
	}{
		embed: embed(*k),
	}
	return json.Marshal(marshaler)
}
