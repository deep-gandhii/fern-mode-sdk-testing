# frozen_string_literal: true

require 'uri'

module Fern
  module Agents
    module Widget
      module Avatar
        class Client
          def initialize(client:)
            @client = client
          end

          # Sets the avatar for an agent displayed in the widget
          #
          # @param agent_id [String] The id of an agent. This is returned on agent creation.
          # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Agents::Widget::Avatar::Types::BodyPostAgentAvatarV1ConvaiAgentsAgentIDAvatarPost}.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::PostAgentAvatarResponseModel]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def create(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :agent_id' if params[:agent_id].to_s.empty?
            body = ::Fern::Internal::Multipart::FormData.new
            body.add_file(name: 'avatar_file', file: params[:avatar_file]) if params.key?(:avatar_file)
            request = ::Fern::Internal::Multipart::Request.new(
              base_url: request_options[:base_url],
              method: 'POST',
              path: "v1/convai/agents/#{URI.encode_uri_component(params[:agent_id].to_s)}/avatar",
              body: body,
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::PostAgentAvatarResponseModel.load(body) }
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
