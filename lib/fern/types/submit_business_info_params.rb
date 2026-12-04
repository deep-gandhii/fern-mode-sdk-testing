# frozen_string_literal: true

module Fern
  module Types
    # Finalize the onboarding interview: create a text knowledge source and mark done.
    class SubmitBusinessInfoParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::SubmitBusinessInfoParamsSmbToolType }, optional: true, nullable: false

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
