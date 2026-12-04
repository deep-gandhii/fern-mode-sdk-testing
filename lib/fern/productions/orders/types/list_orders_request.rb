# frozen_string_literal: true

module Fern
  module Productions
    module Orders
      module Types
        class ListOrdersRequest < ::Fern::Internal::Types::Model
          # Maximum number of orders to return per page.
          field :page_size, -> { Integer }, optional: true, nullable: true

          # Number of orders to skip for pagination.
          field :offset, -> { Integer }, optional: true, nullable: true

          # Filter orders by one or more statuses.
          field :status, -> { ::Fern::Internal::Types::Array[::Fern::Types::OrderState] }, optional: true, nullable: true

          # Filter orders created on or after this date.
          field :start_date, -> { String }, optional: true, nullable: true

          # Filter orders created on or before this date.
          field :end_date, -> { String }, optional: true, nullable: true
        end
      end
    end
  end
end
