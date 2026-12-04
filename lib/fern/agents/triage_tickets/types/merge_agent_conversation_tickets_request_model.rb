# frozen_string_literal: true

module Fern
  module Agents
    module TriageTickets
      module Types
        class MergeAgentConversationTicketsRequestModel < ::Fern::Internal::Types::Model
          field :agentqa_ticket_id, -> { String }, optional: false, nullable: false
          # Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue.
          field :source_ticket_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false

          def validate!
            ::Fern::Validator.validate_array!(source_ticket_ids, 'source_ticket_ids', min_items: 1, max_items: 50)
          end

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
