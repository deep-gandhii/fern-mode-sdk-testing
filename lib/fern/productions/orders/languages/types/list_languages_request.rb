# frozen_string_literal: true

module Fern
  module Productions
    module Orders
      module Languages
        module Types
          class ListLanguagesRequest < ::Fern::Internal::Types::Model
            # The kind of order item.
            field :order_item_kind, -> { ::Fern::Types::OrderItemKind }, optional: false, nullable: false
          end
        end
      end
    end
  end
end
