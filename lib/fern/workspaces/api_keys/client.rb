# frozen_string_literal: true

module Fern
  module Workspaces
    module APIKeys
      class Client
        def initialize(client:)
          @client = client
        end

        # Disable the API key used to authenticate this request. Requires the query parameter `api_key_name=self` as an explicit confirmation.
        #
        # @param api_key_name [String] Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [Object]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def disable(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          query_params = {}
          query_params['api_key_name'] = params[:api_key_name] if params.key?(:api_key_name)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/workspaces/api-keys/disable',
            query: query_params,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::JSON.parse(body) }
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
