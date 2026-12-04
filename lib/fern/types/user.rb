# frozen_string_literal: true

module Fern
  module Types
    class User < ::Fern::Internal::Types::Model
      # The unique identifier of the user.
      field :user_id, -> { String }, optional: false, nullable: false
      # The unique identifier of the workspace this user's API key belongs to.
      field :workspace_id, -> { String }, optional: false, nullable: false
      field :subscription, -> { ::Fern::Types::SubscriptionResponse }, optional: false, nullable: false
      # Whether the user is new. This field is deprecated and will be removed in the future. Use 'created_at' instead.
      field :is_new_user, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # This field is deprecated and will be removed in a future major version. Instead use subscription.trust_on_invoice_creation.
      field :can_use_delayed_payment_methods, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Whether the user's onboarding is completed.
      field :is_onboarding_completed, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Whether the user's onboarding checklist is completed.
      field :is_onboarding_checklist_completed, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false
      # Whether to show compliance terms (ToS, Privacy Policy, biometric consent) during onboarding. Set for users signing up from the marketing site.
      field :show_compliance_terms, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # First name of the user.
      field :first_name, -> { String }, optional: true, nullable: true
      # Whether the user's API key is hashed.
      field :is_api_key_hashed, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # The preview of the user's API key.
      field :xi_api_key_preview, -> { String }, optional: true, nullable: true
      # The referral link code of the user.
      field :referral_link_code, -> { String }, optional: true, nullable: true
      # The Partnerstack partner default link of the user.
      field :partnerstack_partner_default_link, -> { String }, optional: true, nullable: true
      # The unix timestamp of the user's creation. 0 if the user was created before the unix timestamp was added.
      field :created_at, -> { Integer }, optional: false, nullable: false
      # Seat types for workspace members.
      field :seat_type, -> { ::Fern::Types::SeatType }, optional: false, nullable: false

      def self.load(str)
        coerce(::JSON.parse(str, symbolize_names: true))
      end

      def self.dump(value)
        coerced = coerce(value)
        ::JSON.generate(coerced.nil? || !coerced.respond_to?(:to_h) ? coerced : coerced.to_h)
      end
    end
  end
end
