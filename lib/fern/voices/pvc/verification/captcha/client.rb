# frozen_string_literal: true

require 'uri'

module Fern
  module Voices
    module Pvc
      module Verification
        module Captcha
          class Client
            def initialize(client:)
              @client = client
            end

            # Get captcha for PVC voice verification.
            #
            # @param voice_id [String] Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
            # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
            # @return [nil]
            # @raise [ArgumentError] A required path parameter is missing or empty.
            # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
            def get(request_options: {}, **params)
              params = ::Fern::Internal::Types::Utils.normalize_keys(params)
              raise ArgumentError, 'missing keyword: :voice_id' if params[:voice_id].to_s.empty?
              request = ::Fern::Internal::JSON::Request.new(
                base_url: request_options[:base_url],
                method: 'GET',
                path: "v1/voices/pvc/#{URI.encode_uri_component(params[:voice_id].to_s)}/captcha",
                request_options: request_options,
              )
              response = @client.send(request)
              code = response.code.to_i
              return if code.between?(200, 299)

              error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
              error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
              raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
            end

            # Submit captcha verification for PVC voice.
            #
            # @param voice_id [String] Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
            # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Voices::Pvc::Verification::Captcha::Types::BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIDCaptchaPost}.
            # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
            # @return [::Fern::Types::VerifyPvcVoiceCaptchaResponseModel]
            # @raise [ArgumentError] A required path parameter is missing or empty.
            # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
            def verify(request_options: {}, **params)
              params = ::Fern::Internal::Types::Utils.normalize_keys(params)
              raise ArgumentError, 'missing keyword: :voice_id' if params[:voice_id].to_s.empty?
              body = ::Fern::Internal::Multipart::FormData.new
              body.add_file(name: 'recording', file: params[:recording]) if params.key?(:recording)
              request = ::Fern::Internal::Multipart::Request.new(
                base_url: request_options[:base_url],
                method: 'POST',
                path: "v1/voices/pvc/#{URI.encode_uri_component(params[:voice_id].to_s)}/captcha",
                body: body,
                request_options: request_options,
              )
              response = @client.send(request)
              code = response.code.to_i
              if code.between?(200, 299)
                result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::VerifyPvcVoiceCaptchaResponseModel.load(body) }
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
end
