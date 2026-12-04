# frozen_string_literal: true

module Fern
  module ServiceAccounts
    module Types
      class BodyCreateServiceAccountV1ServiceAccountsPost < ::Fern::Internal::Types::Model
        field :name, -> { String }, optional: false, nullable: false
        # List of groups with their permission levels to share with by default. Each entry should specify a group_id and a permission_level (admin, editor, or viewer).
        field :default_sharing_groups, -> { ::Fern::Internal::Types::Array[::Fern::Types::DefaultSharingGroupConfig] }, optional: true, nullable: true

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
