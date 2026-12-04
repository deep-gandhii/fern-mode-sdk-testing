# frozen_string_literal: true

module Fern
  module Types
    # Create a new service (classic, rental, or group) in the system.
    class CreateServiceParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::CreateServiceParamsSmbToolType }, optional: true, nullable: false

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
