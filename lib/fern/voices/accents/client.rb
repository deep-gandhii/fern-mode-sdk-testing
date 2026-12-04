# frozen_string_literal: true

module Fern
  module Voices
    module Accents
      class Client
        def initialize(client:)
          @client = client
        end

        # Gets the list of available accents in the shared voice library.
        #
        # @param language [String, nil] If provided, only accents for this language code are returned.
        # @param model_id [String, nil] If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::GetVoiceAccentsResponseModel]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def get(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          query_params = {}
          query_params['language'] = params[:language] if params.key?(:language)
          query_params['model_id'] = params[:model_id] if params.key?(:model_id)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: 'v1/voices/accents',
            query: query_params,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::GetVoiceAccentsResponseModel.load(body) }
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
