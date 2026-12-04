# frozen_string_literal: true

require 'uri'

module Fern
  module Workspace
    module Groups
      class Client
        def initialize(client:)
          @client = client
        end

        # Get all groups in the workspace
        #
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [Hash{String => ::Fern::Types::WorkspaceGroupResponseModel}]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def list(request_options: {}, **params)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: 'v1/workspace/groups',
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Internal::Types::Hash[String, ::Fern::Types::WorkspaceGroupResponseModel].coerce(::JSON.parse(body, symbolize_names: false)) }
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Searches for user groups in the workspace. Multiple or no groups may be returned.
        #
        # @param name [String] Name of the target group.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [Array<::Fern::Types::WorkspaceGroupByNameResponseModel>]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def search(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          query_params = {}
          query_params['name'] = params[:name] if params.key?(:name)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: 'v1/workspace/groups/search',
            query: query_params,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Internal::Types::Array[::Fern::Types::WorkspaceGroupByNameResponseModel].coerce(::JSON.parse(body, symbolize_names: false)) }
            result&.each { |item| item.validate! if item.respond_to?(:validate!) }
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Sets the monthly credit usage limit of a billing group, or removes it with `unlimited`. Requires admin access.
        #
        # @param group_id [String] The ID of the target group.
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Workspace::Groups::Types::UpdateWorkspaceGroupUsageLimitRequestModel}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::UpdateWorkspaceGroupUsageLimitResponseModel]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def update_usage_limit(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :group_id' if params[:group_id].to_s.empty?
          request_body = ::Fern::Workspace::Groups::Types::UpdateWorkspaceGroupUsageLimitRequestModel.new(params.except(:group_id))
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'PUT',
            path: "v1/workspace/groups/#{URI.encode_uri_component(params[:group_id].to_s)}/usage-limit",
            body: request_body.to_h.except('group_id'),
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::UpdateWorkspaceGroupUsageLimitResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        def members
          @members ||= Members::Client.new(client: @client)
        end
      end
    end
  end
end
