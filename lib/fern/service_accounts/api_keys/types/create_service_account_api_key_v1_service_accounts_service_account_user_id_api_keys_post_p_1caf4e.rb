# frozen_string_literal: true

module Fern
  module ServiceAccounts
    module APIKeys
      module Types
        module BodyCreateServiceAccountApiKeyV1ServiceAccountsServiceAccountUserIdApiKeysPostPermissions
          extend ::Fern::Internal::Types::Union

          member -> { ::Fern::Internal::Types::Array[::Fern::Types::PermissionType] }
          member -> { ::Fern::ServiceAccounts::APIKeys::Types::Permissions21 }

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
