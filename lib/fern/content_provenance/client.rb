# frozen_string_literal: true

module Fern
  module ContentProvenance
    class Client
      def initialize(client:)
        @client = client
      end

      # Check an audio file for an embedded ElevenLabs watermark. This endpoint is in beta and may change.
      #
      # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::ContentProvenance::Types::BodyCheckWatermarkV1ContentProvenanceWatermarkPost}.
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::WatermarkCheck]
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def watermark(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        body = ::Fern::Internal::Multipart::FormData.new
        body.add_file(name: 'file', file: params[:file]) if params.key?(:file)
        body.add(name: 'version', value: params[:version]) if params.key?(:version)
        request = ::Fern::Internal::Multipart::Request.new(
          base_url: request_options[:base_url],
          method: 'POST',
          path: 'v1/content-provenance/watermark',
          body: body,
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::WatermarkCheck.load(body) }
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
