package client

import (
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	requesters "github.com/deep-gandhii/fern-mode-sdk-testing/customersupport/requesters"
	slapolicies "github.com/deep-gandhii/fern-mode-sdk-testing/customersupport/slapolicies"
	tags "github.com/deep-gandhii/fern-mode-sdk-testing/customersupport/tags"
	tickets "github.com/deep-gandhii/fern-mode-sdk-testing/customersupport/tickets"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
)

type Client struct {
	Requesters  *requesters.Client
	Tags        *tags.Client
	SlaPolicies *slapolicies.Client
	Tickets     *tickets.Client

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		Requesters:  requesters.NewClient(options),
		Tags:        tags.NewClient(options),
		SlaPolicies: slapolicies.NewClient(options),
		Tickets:     tickets.NewClient(options),
		options:     options,
		baseURL:     options.BaseURL,
		caller: internal.NewCaller(
			&internal.CallerParams{
				Client:         options.HTTPClient,
				MaxAttempts:    options.MaxAttempts,
				DisableRetries: options.DisableRetries,
			},
		),
	}
}
