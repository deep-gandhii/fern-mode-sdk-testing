# frozen_string_literal: true

module Fern
  module ForcedAlignment
    class Client
      def initialize(client:)
        @client = client
      end

      # Force align an audio file to text. Use this endpoint to get the timing information for each character and word in an audio file based on a provided text transcript.
      #
      # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::ForcedAlignment::Types::BodyCreateForcedAlignmentV1ForcedAlignmentPost}.
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::ForcedAlignmentResponseModel]
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def create(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        body = ::Fern::Internal::Multipart::FormData.new
        body.add_file(name: 'file', file: params[:file]) if params.key?(:file)
        body.add(name: 'text', value: params[:text]) if params.key?(:text)
        request = ::Fern::Internal::Multipart::Request.new(
          base_url: request_options[:base_url],
          method: 'POST',
          path: 'v1/forced-alignment',
          body: body,
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::ForcedAlignmentResponseModel.load(body) }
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
