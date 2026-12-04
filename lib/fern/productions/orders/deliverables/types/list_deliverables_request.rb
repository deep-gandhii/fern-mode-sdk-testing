# frozen_string_literal: true

module Fern
  module Productions
    module Orders
      module Deliverables
        module Types
          class ListDeliverablesRequest < ::Fern::Internal::Types::Model
            # The ID of the order.
            field :order_id, -> { String }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
