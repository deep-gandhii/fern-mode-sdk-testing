# frozen_string_literal: true

module Fern
  module Workspace
    module AuthConnections
      module Types
        module CreateAuthConnectionsRequest
          extend ::Fern::Internal::Types::Union

          member -> { ::Fern::Types::CreateOAuth2ClientCredsRequest }
          member -> { ::Fern::Types::CreateCustomHeaderAuthRequest }
          member -> { ::Fern::Types::CreateBasicAuthRequest }
          member -> { ::Fern::Types::CreateBearerAuthRequest }
          member -> { ::Fern::Types::CreateOAuth2JwtRequest }
          member -> { ::Fern::Types::CreatePrivateKeyJwtRequest }
          member -> { ::Fern::Types::CreateMtlsAuthRequest }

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
  end
end
