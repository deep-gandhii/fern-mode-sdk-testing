package client

import (
	core "github.com/deep-gandhii/fern-mode-sdk-testing/core"
	internal "github.com/deep-gandhii/fern-mode-sdk-testing/internal"
	assets "github.com/deep-gandhii/fern-mode-sdk-testing/reception/assets"
	billing "github.com/deep-gandhii/fern-mode-sdk-testing/reception/billing"
	businessprofile "github.com/deep-gandhii/fern-mode-sdk-testing/reception/businessprofile"
	holidays "github.com/deep-gandhii/fern-mode-sdk-testing/reception/holidays"
	knowledgesources "github.com/deep-gandhii/fern-mode-sdk-testing/reception/knowledgesources"
	locations "github.com/deep-gandhii/fern-mode-sdk-testing/reception/locations"
	phonenumbers "github.com/deep-gandhii/fern-mode-sdk-testing/reception/phonenumbers"
	productsclient "github.com/deep-gandhii/fern-mode-sdk-testing/reception/products/client"
	pronunciationrules "github.com/deep-gandhii/fern-mode-sdk-testing/reception/pronunciationrules"
	receptionistsclient "github.com/deep-gandhii/fern-mode-sdk-testing/reception/receptionists/client"
	services "github.com/deep-gandhii/fern-mode-sdk-testing/reception/services"
	staff "github.com/deep-gandhii/fern-mode-sdk-testing/reception/staff"
	subscriptions "github.com/deep-gandhii/fern-mode-sdk-testing/reception/subscriptions"
	teamclient "github.com/deep-gandhii/fern-mode-sdk-testing/reception/team/client"
	tiers "github.com/deep-gandhii/fern-mode-sdk-testing/reception/tiers"
	workspaces "github.com/deep-gandhii/fern-mode-sdk-testing/reception/workspaces"
)

type Client struct {
	Services           *services.Client
	Assets             *assets.Client
	Products           *productsclient.Client
	Staff              *staff.Client
	Receptionists      *receptionistsclient.Client
	PronunciationRules *pronunciationrules.Client
	PhoneNumbers       *phonenumbers.Client
	Holidays           *holidays.Client
	Locations          *locations.Client
	BusinessProfile    *businessprofile.Client
	KnowledgeSources   *knowledgesources.Client
	Workspaces         *workspaces.Client
	Subscriptions      *subscriptions.Client
	Tiers              *tiers.Client
	Billing            *billing.Client
	Team               *teamclient.Client

	options *core.RequestOptions
	baseURL string
	caller  *internal.Caller
}

func NewClient(options *core.RequestOptions) *Client {
	return &Client{
		Services:           services.NewClient(options),
		Assets:             assets.NewClient(options),
		Products:           productsclient.NewClient(options),
		Staff:              staff.NewClient(options),
		Receptionists:      receptionistsclient.NewClient(options),
		PronunciationRules: pronunciationrules.NewClient(options),
		PhoneNumbers:       phonenumbers.NewClient(options),
		Holidays:           holidays.NewClient(options),
		Locations:          locations.NewClient(options),
		BusinessProfile:    businessprofile.NewClient(options),
		KnowledgeSources:   knowledgesources.NewClient(options),
		Workspaces:         workspaces.NewClient(options),
		Subscriptions:      subscriptions.NewClient(options),
		Tiers:              tiers.NewClient(options),
		Billing:            billing.NewClient(options),
		Team:               teamclient.NewClient(options),
		options:            options,
		baseURL:            options.BaseURL,
		caller: internal.NewCaller(
			&internal.CallerParams{
				Client:         options.HTTPClient,
				MaxAttempts:    options.MaxAttempts,
				DisableRetries: options.DisableRetries,
			},
		),
	}
}
