package executions

import (
	context "context"
	tools "github.com/deep-gandhii/fern-mode-sdk-testing/agents/tools"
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

// Get paginated list of tool executions for a specific tool.
func (c *Client) Get(ctx context.Context, toolId string, request *tools.GetExecutionsRequest, opts ...option.RequestOption) (*types.GetToolExecutionsPageResponseModel, error) {
	response, err := c.WithRawResponse.Get(ctx, toolId, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
