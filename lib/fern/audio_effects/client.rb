# frozen_string_literal: true

module Fern
  module AudioEffects
    class Client
      def initialize(client:)
        @client = client
      end

      # Lists the filter presets, reverb environments, and background noises that `audio_effects` can reference in Text to Speech, Text to Dialogue, and agent configurations.
      #
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::AudioEffectsCatalogResponseModel]
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def get_catalog(request_options: {}, **params)
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'GET',
          path: 'v1/audio-effects/catalog',
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::AudioEffectsCatalogResponseModel.load(body) }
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
