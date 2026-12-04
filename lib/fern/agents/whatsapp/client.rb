# frozen_string_literal: true

module Fern
  module Agents
    module Whatsapp
      class Client
        def initialize(client:)
          @client = client
        end

        # Make an outbound call via WhatsApp
        #
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Agents::Whatsapp::Types::BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::WhatsAppOutboundCallResponse]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def outbound_call(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          request_body = ::Fern::Agents::Whatsapp::Types::BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPost.new(params)
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/convai/whatsapp/outbound-call',
            body: request_body.to_h,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::WhatsAppOutboundCallResponse.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Send an outbound message via WhatsApp
        #
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Agents::Whatsapp::Types::BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::WhatsAppOutboundMessageResponse]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def outbound_message(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          request_body = ::Fern::Agents::Whatsapp::Types::BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePost.new(params)
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/convai/whatsapp/outbound-message',
            body: request_body.to_h,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::WhatsAppOutboundMessageResponse.load(body) }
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
