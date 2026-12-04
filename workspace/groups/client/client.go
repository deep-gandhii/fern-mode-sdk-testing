package client

import (
	context "context"
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	option "github.com/deep-gandhii/fern-mode-sdk-testing/option"
	types "github.com/deep-gandhii/fern-mode-sdk-testing/types"
	workspace "github.com/deep-gandhii/fern-mode-sdk-testing/workspace"
	members "github.com/deep-gandhii/fern-mode-sdk-testing/workspace/groups/members"
)

type Client struct {
	WithRawResponse *RawClient

	Members *members.Client

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		WithRawResponse: NewRawClient(options),
		Members:         members.NewClient(options),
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

// Get all groups in the workspace
func (c *Client) List(ctx context.Context, opts ...option.RequestOption) (map[string]*types.WorkspaceGroupResponseModel, error) {
	response, err := c.WithRawResponse.List(ctx, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}

// Searches for user groups in the workspace. Multiple or no groups may be returned.
func (c *Client) Search(ctx context.Context, request *workspace.SearchGroupsRequest, opts ...option.RequestOption) ([]*types.WorkspaceGroupByNameResponseModel, error) {
	response, err := c.WithRawResponse.Search(ctx, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}

// Sets the monthly credit usage limit of a billing group, or removes it with `unlimited`. Requires admin access.
func (c *Client) UpdateUsageLimit(ctx context.Context, groupId string, request *workspace.UpdateWorkspaceGroupUsageLimitRequestModel, opts ...option.RequestOption) (*types.UpdateWorkspaceGroupUsageLimitResponseModel, error) {
	response, err := c.WithRawResponse.UpdateUsageLimit(ctx, groupId, request, opts...)
	if err != nil {
		return nil, err
	}
	return response.Body, nil
}
