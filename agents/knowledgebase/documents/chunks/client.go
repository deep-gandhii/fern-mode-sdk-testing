package chunks

import (
	context "context"
	documents "github.com/deep-gandhii/fern-mode-sdk-testing/agents/knowledgebase/documents"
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

// Get all RAG chunks for a specific knowledge base document.
func (c *Client) List(ctx context.Context, documentationId string, request *documents.ListChunksRequest, opts ...option.RequestOption) (*types.KnowledgeBaseDocumentChunksResponseModel, error) {
	response, err := c.WithRawResponse.List(ctx, documentationId, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
