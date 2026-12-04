# frozen_string_literal: true

require 'uri'

module Fern
  module Reception
    module Billing
      class Client
        def initialize(client:)
          @client = client
        end

        # List the invoices charged to the reseller's card, newest first, one per workspace invoice
        #
        # @param cursor [String, nil] Pagination cursor from previous response
        # @param page_size [Integer, nil] Number of invoices per page
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::ResellerInvoicesResponse]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def list_invoices(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          query_params = {}
          query_params['cursor'] = params[:cursor] if params.key?(:cursor)
          query_params['page_size'] = params[:page_size] if params.key?(:page_size)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: 'v1/reception/reseller/billing/invoices',
            query: query_params,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::ResellerInvoicesResponse.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Get one invoice charged to the reseller's card, broken down into the workspace invoice's lines
        #
        # @param invoice_id [String] ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::ResellerInvoiceDetail]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def get_invoice(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :invoice_id' if params[:invoice_id].to_s.empty?
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: "v1/reception/reseller/billing/invoices/#{URI.encode_uri_component(params[:invoice_id].to_s)}",
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::ResellerInvoiceDetail.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # List the next workspace renewals the reseller's card will be charged for, soonest first
        #
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::ResellerUpcomingPaymentsResponse]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def list_upcoming_payments(request_options: {}, **params)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: 'v1/reception/reseller/billing/upcoming',
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::ResellerUpcomingPaymentsResponse.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end
      end
    end
  end
end
