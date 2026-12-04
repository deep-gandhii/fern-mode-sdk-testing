# frozen_string_literal: true

module Fern
  module Agents
    module Tests
      module Types
        class DeleteTestsRequest < ::Fern::Internal::Types::Model
          # The id of a chat response test. This is returned on test creation.
          field :test_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
