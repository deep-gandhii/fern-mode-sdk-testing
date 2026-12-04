# frozen_string_literal: true

module Fern
  module Types
    module TicketSecondaryAssigneeChangedEventResponseAuthor
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::TicketEventAiAgentAuthorResponse }, key: 'ai_agent'
      member -> { ::Fern::Types::TicketEventHumanAgentAuthorResponse }, key: 'human_agent'
      member -> { ::Fern::Types::TicketEventRequesterAuthorResponse }, key: 'requester'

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
