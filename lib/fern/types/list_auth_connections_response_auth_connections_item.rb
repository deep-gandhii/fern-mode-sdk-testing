# frozen_string_literal: true

module Fern
  module Types
    module ListAuthConnectionsResponseAuthConnectionsItem
      extend ::Fern::Internal::Types::Union

      discriminant :auth_type
      member -> { ::Fern::Types::APIIntegrationOAuth2AuthCodeResponse }, key: 'api_integration_oauth2_auth_code'
      member -> { ::Fern::Types::APIIntegrationOAuth2CustomAppResponse }, key: 'api_integration_oauth2_custom_app'
      member -> { ::Fern::Types::BasicAuthResponse }, key: 'basic_auth'
      member -> { ::Fern::Types::BearerAuthResponse }, key: 'bearer_auth'
      member -> { ::Fern::Types::CustomHeaderAuthResponse }, key: 'custom_header_auth'
      member -> { ::Fern::Types::MtlsAuthResponse }, key: 'mtls'
      member -> { ::Fern::Types::OAuth2ClientCredsResponse }, key: 'oauth2_client_credentials'
      member -> { ::Fern::Types::OAuth2JwtResponse }, key: 'oauth2_jwt'
      member -> { ::Fern::Types::PrivateKeyJwtResponse }, key: 'private_key_jwt'
      member -> { ::Fern::Types::RefreshTokenAuthResponse }, key: 'refresh_token_auth'
      member -> { ::Fern::Types::SlackBotAuthResponse }, key: 'slack_bot_auth'
      member -> { ::Fern::Types::URLSecretAuthResponse }, key: 'url_secret'
      member -> { ::Fern::Types::WhatsAppAuthResponse }, key: 'whatsapp_auth'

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
