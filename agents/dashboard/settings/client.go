package settings

import (
	context "context"
	dashboard "github.com/deep-gandhii/fern-mode-sdk-testing/agents/dashboard"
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

// Retrieve Convai dashboard settings for the workspace
func (c *Client) Get(ctx context.Context, opts ...option.RequestOption) (*types.GetConvAiDashboardSettingsResponseModel, error) {
	response, err := c.WithRawResponse.Get(ctx, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}

// Update Convai dashboard settings for the workspace
func (c *Client) Update(ctx context.Context, request *dashboard.PatchConvAiDashboardSettingsRequest, opts ...option.RequestOption) (*types.GetConvAiDashboardSettingsResponseModel, error) {
	response, err := c.WithRawResponse.Update(ctx, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
