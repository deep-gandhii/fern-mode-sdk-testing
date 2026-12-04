# frozen_string_literal: true

require 'uri'

module Fern
  module Samples
    class Client
      def initialize(client:)
        @client = client
      end

      # Removes a sample by its ID.
      #
      # @param voice_id [String] ID of the voice to be used. You can use the [Get voices](/docs/api-reference/voices/search) endpoint list all the available voices.
      # @param sample_id [String] ID of the sample to be used. You can use the [Get voices](/docs/api-reference/voices/get) endpoint list all the available samples for a voice.
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::DeleteSampleResponse]
      # @raise [ArgumentError] A required path parameter is missing or empty.
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def delete(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        raise ArgumentError, 'missing keyword: :voice_id' if params[:voice_id].to_s.empty?
        raise ArgumentError, 'missing keyword: :sample_id' if params[:sample_id].to_s.empty?
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'DELETE',
          path: "v1/voices/#{URI.encode_uri_component(params[:voice_id].to_s)}/samples/#{URI.encode_uri_component(params[:sample_id].to_s)}",
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::DeleteSampleResponse.load(body) }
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
