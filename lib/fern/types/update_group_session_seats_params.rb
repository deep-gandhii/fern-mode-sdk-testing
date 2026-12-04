# frozen_string_literal: true

module Fern
  module Types
    # Change the seat count of an existing group session registration.
    class UpdateGroupSessionSeatsParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::UpdateGroupSessionSeatsParamsSmbToolType }, optional: true, nullable: false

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
