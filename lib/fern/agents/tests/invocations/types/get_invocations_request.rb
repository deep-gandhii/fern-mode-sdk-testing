# frozen_string_literal: true

module Fern
  module Agents
    module Tests
      module Invocations
        module Types
          class GetInvocationsRequest < ::Fern::Internal::Types::Model
            # The id of a test invocation. This is returned when tests are run.
            field :test_invocation_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
