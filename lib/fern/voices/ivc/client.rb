# frozen_string_literal: true

module Fern
  module Voices
    module Ivc
      class Client
        def initialize(client:)
          @client = client
        end

        # Create a voice clone and add it to your Voices
        #
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Voices::Ivc::Types::AddVoiceRequest}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::AddVoiceIvcResponseModel]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def create(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          body = ::Fern::Internal::Multipart::FormData.new
          body.add(name: 'name', value: params[:name]) if params.key?(:name)
          params[:files]&.each { |item| body.add_file(name: 'files', file: item) }
          body.add(name: 'remove_background_noise', value: params[:remove_background_noise]) if params.key?(:remove_background_noise)
          body.add(name: 'description', value: params[:description]) if params.key?(:description)
          body.add(name: 'labels', value: params[:labels]) if params.key?(:labels)
          request = ::Fern::Internal::Multipart::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/voices/add',
            body: body,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::AddVoiceIvcResponseModel.load(body) }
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
