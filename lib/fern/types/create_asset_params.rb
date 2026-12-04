# frozen_string_literal: true

module Fern
  module Types
    class CreateAssetParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::CreateAssetParamsSmbToolType }, optional: true, nullable: false
      # Whether to offer an available_hours timezone, set from the workspace's enable_per_resource_timezones.
      field :per_resource_timezones, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
