package client

import (
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	invites "github.com/deep-gandhii/fern-mode-sdk-testing/reception/team/invites"
	members "github.com/deep-gandhii/fern-mode-sdk-testing/reception/team/members"
)

type Client struct {
	Members *members.Client
	Invites *invites.Client

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		Members: members.NewClient(options),
		Invites: invites.NewClient(options),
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
