# frozen_string_literal: true

module Fern
  module Types
    # Cancel an entire group session and notify every registered participant.
    # Destructive -- prefer ``cancel_group_session_registration`` for cancelling
    # a single attendee.
    class CancelGroupSessionForAllParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::CancelGroupSessionForAllParamsSmbToolType }, optional: true, nullable: false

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
