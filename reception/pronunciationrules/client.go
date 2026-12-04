package pronunciationrules

import (
	context "context"
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	option "github.com/deep-gandhii/fern-mode-sdk-testing/option"
	reception "github.com/deep-gandhii/fern-mode-sdk-testing/reception"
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

// Get how the receptionists say this business's words on calls.
func (c *Client) Get(ctx context.Context, request *reception.GetPronunciationRulesRequest, opts ...option.RequestOption) (*types.ReceptionPronunciationRulesResponse, error) {
	response, err := c.WithRawResponse.Get(ctx, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}

// Replace how the receptionists say this business's words on calls. Send the full list; an empty list clears the rules.
func (c *Client) Set(ctx context.Context, request *reception.ReceptionSetPronunciationRulesRequest, opts ...option.RequestOption) (*types.ReceptionPronunciationRulesResponse, error) {
	response, err := c.WithRawResponse.Set(ctx, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
