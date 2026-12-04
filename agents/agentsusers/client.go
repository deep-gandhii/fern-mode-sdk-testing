package agentsusers

import (
	context "context"
	agents "github.com/deep-gandhii/fern-mode-sdk-testing/agents"
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	option "github.com/deep-gandhii/fern-mode-sdk-testing/option"
	types "github.com/deep-gandhii/fern-mode-sdk-testing/types"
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

// The end user an active identity belongs to in the caller's workspace, e.g. the `user_id` your conversation initiation data sent for them. Use the returned `user_id` with Erase User Memory or Export User Memory. Never creates a user or identity.
func (c *Client) FindByIdentity(ctx context.Context, request *agents.FindAgentsUserByIdentityRequestModel, opts ...option.RequestOption) (*types.FindAgentsUserByIdentityResponseModel, error) {
	response, err := c.WithRawResponse.FindByIdentity(ctx, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
