# frozen_string_literal: true

module Fern
  module Agents
    module BatchCalls
      module Types
        class CancelBatchCallsRequest < ::Fern::Internal::Types::Model
          field :batch_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
