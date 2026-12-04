# frozen_string_literal: true

module Fern
  module Reception
    module Billing
      module Types
        class ListInvoicesBillingRequest < ::Fern::Internal::Types::Model
          # Pagination cursor from previous response
          field :cursor, -> { String }, optional: true, nullable: true

          # Number of invoices per page
          field :page_size, -> { Integer }, optional: true, nullable: true
        end
      end
    end
  end
end
