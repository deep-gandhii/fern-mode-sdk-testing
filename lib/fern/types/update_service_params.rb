# frozen_string_literal: true

module Fern
  module Types
    # Update an existing service's information.
    class UpdateServiceParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::UpdateServiceParamsSmbToolType }, optional: true, nullable: false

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
