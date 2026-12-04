# frozen_string_literal: true

require 'uri'

module Fern
  module Productions
    module Orders
      module Languages
        class Client
          def initialize(client:)
            @client = client
          end

          # Returns the available languages for a given order item kind.
          #
          # @param order_item_kind [String] The kind of order item.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::LanguagesResponse]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def list(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :order_item_kind' if params[:order_item_kind].to_s.empty?
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'GET',
              path: "v1/productions/orders/languages/#{URI.encode_uri_component(params[:order_item_kind].to_s)}",
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::LanguagesResponse.load!(body) }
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
end
