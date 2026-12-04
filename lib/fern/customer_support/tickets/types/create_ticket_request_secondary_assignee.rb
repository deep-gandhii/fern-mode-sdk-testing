# frozen_string_literal: true

module Fern
  module CustomerSupport
    module Tickets
      module Types
        module CreateTicketRequestSecondaryAssignee
          extend ::Fern::Internal::Types::Union

          discriminant :type
          member -> { ::Fern::Types::TicketAiAgentAssigneeRequest }, key: 'ai_agent'
          member -> { ::Fern::Types::TicketHumanAgentAssigneeRequest }, key: 'human_agent'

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
