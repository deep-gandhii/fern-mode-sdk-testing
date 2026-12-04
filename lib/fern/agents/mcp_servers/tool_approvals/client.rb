# frozen_string_literal: true

require 'uri'

module Fern
  module Agents
    module McpServers
      module ToolApprovals
        class Client
          def initialize(client:)
            @client = client
          end

          # Add approval for a specific MCP tool when using per-tool approval mode.
          #
          # @param mcp_server_id [String] ID of the MCP Server.
          # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Agents::McpServers::ToolApprovals::Types::McpToolAddApprovalRequestModel}.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::McpServerResponseModel]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def create(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :mcp_server_id' if params[:mcp_server_id].to_s.empty?
            request_body = ::Fern::Agents::McpServers::ToolApprovals::Types::McpToolAddApprovalRequestModel.new(params.except(:mcp_server_id))
            request_body.validate! if request_body.respond_to?(:validate!)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'POST',
              path: "v1/convai/mcp-servers/#{URI.encode_uri_component(params[:mcp_server_id].to_s)}/tool-approvals",
              body: request_body.to_h.except('mcp_server_id'),
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::McpServerResponseModel.load(body) }
              result.validate! if result.respond_to?(:validate!)
              result
            else
              error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
              error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
              raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
            end
          end

          # Remove approval for a specific MCP tool when using per-tool approval mode.
          #
          # @param mcp_server_id [String] ID of the MCP Server.
          # @param tool_name [String] Name of the MCP tool to remove approval for.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::McpServerResponseModel]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def delete(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :mcp_server_id' if params[:mcp_server_id].to_s.empty?
            raise ArgumentError, 'missing keyword: :tool_name' if params[:tool_name].to_s.empty?
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'DELETE',
              path: "v1/convai/mcp-servers/#{URI.encode_uri_component(params[:mcp_server_id].to_s)}/tool-approvals/#{URI.encode_uri_component(params[:tool_name].to_s)}",
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::McpServerResponseModel.load(body) }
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
