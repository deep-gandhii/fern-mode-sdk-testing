package client

import (
	context "context"
	agents "github.com/deep-gandhii/fern-mode-sdk-testing/agents"
	avatar "github.com/deep-gandhii/fern-mode-sdk-testing/agents/widget/avatar"
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	option "github.com/deep-gandhii/fern-mode-sdk-testing/option"
	types "github.com/deep-gandhii/fern-mode-sdk-testing/types"
)

type Client struct {
	WithRawResponse *RawClient

	Avatar *avatar.Client

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		WithRawResponse: NewRawClient(options),
		Avatar:          avatar.NewClient(options),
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

// Retrieve the widget configuration for an agent
func (c *Client) Get(ctx context.Context, agentId string, request *agents.GetWidgetRequest, opts ...option.RequestOption) (*types.GetAgentEmbedResponseModel, error) {
	response, err := c.WithRawResponse.Get(ctx, agentId, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
