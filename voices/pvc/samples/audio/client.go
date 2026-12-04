package audio

import (
	context "context"
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	option "github.com/deep-gandhii/fern-mode-sdk-testing/option"
	types "github.com/deep-gandhii/fern-mode-sdk-testing/types"
	samples "github.com/deep-gandhii/fern-mode-sdk-testing/voices/pvc/samples"
)

type Client struct {
	WithRawResponse *RawClient

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		WithRawResponse: NewRawClient(options),
		options:         options,
		baseURL:         options.BaseURL,
		caller: internal.NewCaller(
			&internal.CallerParams{
				Client:         options.HTTPClient,
				MaxAttempts:    options.MaxAttempts,
				DisableRetries: options.DisableRetries,
			},
		),
	}
}

// Retrieve the first 30 seconds of voice sample audio with or without noise removal.
func (c *Client) Get(ctx context.Context, voiceId string, sampleId string, request *samples.GetAudioRequest, opts ...option.RequestOption) (*types.VoiceSamplePreviewResponseModel, error) {
	response, err := c.WithRawResponse.Get(ctx, voiceId, sampleId, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
