# frozen_string_literal: true

require 'uri'

module Fern
  module Agents
    module Conversations
      module Feedback
        class Client
          def initialize(client:)
            @client = client
          end

          # Send the feedback for the given conversation
          #
          # @param conversation_id [String] The id of the conversation you're taking the action on.
          # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Agents::Conversations::Feedback::Types::ConversationFeedbackRequestModel}.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [Object]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def create(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :conversation_id' if params[:conversation_id].to_s.empty?
            request_body = ::Fern::Agents::Conversations::Feedback::Types::ConversationFeedbackRequestModel.new(params.except(:conversation_id))
            request_body.validate! if request_body.respond_to?(:validate!)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'POST',
              path: "v1/convai/conversations/#{URI.encode_uri_component(params[:conversation_id].to_s)}/feedback",
              body: request_body.to_h.except('conversation_id'),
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
end
