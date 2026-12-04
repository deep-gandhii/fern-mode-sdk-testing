package items

import (
	context "context"
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	option "github.com/deep-gandhii/fern-mode-sdk-testing/option"
	orders "github.com/deep-gandhii/fern-mode-sdk-testing/productions/orders"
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

// Adds or updates an order item on an open order. Returns the item ID and the quoted price.
func (c *Client) Upsert(ctx context.Context, orderId OrderId, request *orders.BodyUpsertOrderItemV1ProductionsOrdersOrderIdItemsPost, opts ...option.RequestOption) (*types.UpsertOrderItemResponse, error) {
	response, err := c.WithRawResponse.Upsert(ctx, orderId, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}

// Removes an order item from an open order.
func (c *Client) Remove(ctx context.Context, orderId OrderId, itemId ItemId, opts ...option.RequestOption) (*types.RemoveOrderItemResponse, error) {
	response, err := c.WithRawResponse.Remove(ctx, orderId, itemId, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
