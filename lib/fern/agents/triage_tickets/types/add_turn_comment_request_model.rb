# frozen_string_literal: true

module Fern
  module Agents
    module TriageTickets
      module Types
        class AddTurnCommentRequestModel < ::Fern::Internal::Types::Model
          field :agentqa_ticket_id, -> { String }, optional: false, nullable: false
          # Zero-based index of the transcript turn this comment refers to.
          field :turn_index, -> { Integer }, optional: false, nullable: false
          # What went wrong at this turn.
          field :comment, -> { String }, optional: false, nullable: false

          def validate!
            ::Fern::Validator.validate_integer!(turn_index, 'turn_index', min: 0)
            ::Fern::Validator.validate_string!(comment, 'comment', min_length: 1, max_length: 10_000)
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
