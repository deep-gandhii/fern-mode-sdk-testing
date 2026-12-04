package client

import (
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	image "github.com/deep-gandhii/fern-mode-sdk-testing/flows/image"
	templatesclient "github.com/deep-gandhii/fern-mode-sdk-testing/flows/templates/client"
	texttospeech "github.com/deep-gandhii/fern-mode-sdk-testing/flows/texttospeech"
	video "github.com/deep-gandhii/fern-mode-sdk-testing/flows/video"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
)

type Client struct {
	Video        *video.Client
	Image        *image.Client
	TextToSpeech *texttospeech.Client
	Templates    *templatesclient.Client

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		Video:        video.NewClient(options),
		Image:        image.NewClient(options),
		TextToSpeech: texttospeech.NewClient(options),
		Templates:    templatesclient.NewClient(options),
		options:      options,
		baseURL:      options.BaseURL,
		caller: internal.NewCaller(
			&internal.CallerParams{
				Client:         options.HTTPClient,
				MaxAttempts:    options.MaxAttempts,
				DisableRetries: options.DisableRetries,
			},
		),
	}
}
