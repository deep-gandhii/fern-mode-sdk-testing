# frozen_string_literal: true

module Fern
  module Reception
    module Billing
      module Types
        class GetInvoiceBillingRequest < ::Fern::Internal::Types::Model
          # ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.
          field :invoice_id, -> { String }, optional: false, nullable: false
        end
      end
    end
  end
end
