package client

import (
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	audio "github.com/deep-gandhii/fern-mode-sdk-testing/voices/samples/audio"
)

type Client struct {
	Audio *audio.Client

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		Audio:   audio.NewClient(options),
		options: options,
		baseURL: options.BaseURL,
		caller: internal.NewCaller(
			&internal.CallerParams{
				Client:         options.HTTPClient,
				MaxAttempts:    options.MaxAttempts,
				DisableRetries: options.DisableRetries,
			},
		),
	}
}
