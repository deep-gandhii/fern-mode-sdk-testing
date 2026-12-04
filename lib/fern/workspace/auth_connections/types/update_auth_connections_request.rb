# frozen_string_literal: true

module Fern
  module Workspace
    module AuthConnections
      module Types
        module UpdateAuthConnectionsRequest
          extend ::Fern::Internal::Types::Union

          member -> { ::Fern::Types::UpdateOAuth2ClientCredsRequest }
          member -> { ::Fern::Types::UpdateBasicAuthRequest }
          member -> { ::Fern::Types::UpdateBearerAuthRequest }
          member -> { ::Fern::Types::UpdateOAuth2JwtRequest }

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
