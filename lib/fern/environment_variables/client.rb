# frozen_string_literal: true

require 'uri'

module Fern
  module EnvironmentVariables
    class Client
      def initialize(client:)
        @client = client
      end

      # List all environment variables for the workspace with optional filtering
      #
      # @param cursor [String, nil] Pagination cursor from previous response
      # @param page_size [Integer, nil] Number of items to return (1-100)
      # @param label [String, nil] Filter by exact label match
      # @param environment [String, nil] Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.
      # @param type [String, nil] Filter by variable type
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::EnvironmentVariablesListResponse]
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def list(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        query_params = {}
        query_params['cursor'] = params[:cursor] if params.key?(:cursor)
        query_params['page_size'] = params[:page_size] if params.key?(:page_size)
        query_params['label'] = params[:label] if params.key?(:label)
        query_params['environment'] = params[:environment] if params.key?(:environment)
        query_params['type'] = params[:type] if params.key?(:type)
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'GET',
          path: 'v1/convai/environment-variables',
          query: query_params,
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::EnvironmentVariablesListResponse.load(body) }
          result.validate! if result.respond_to?(:validate!)
          result
        else
          error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
          error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
          raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
        end
      end

      # Create a new environment variable for the workspace
      #
      # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::EnvironmentVariables::Types::CreateEnvironmentVariablesRequest}.
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::EnvironmentVariableResponse]
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def create(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'POST',
          path: 'v1/convai/environment-variables',
          body: ::Fern::EnvironmentVariables::Types::CreateEnvironmentVariablesRequest.coerce(params).then { |c| !c.nil? && !c.is_a?(::Array) && c.respond_to?(:to_h) ? c.to_h : c },
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::EnvironmentVariableResponse.load(body) }
          result.validate! if result.respond_to?(:validate!)
          result
        else
          error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
          error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
          raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
        end
      end

      # Get a specific environment variable by ID
      #
      # @param env_var_id [String]
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::EnvironmentVariableResponse]
      # @raise [ArgumentError] A required path parameter is missing or empty.
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def get(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        raise ArgumentError, 'missing keyword: :env_var_id' if params[:env_var_id].to_s.empty?
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'GET',
          path: "v1/convai/environment-variables/#{URI.encode_uri_component(params[:env_var_id].to_s)}",
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::EnvironmentVariableResponse.load(body) }
          result.validate! if result.respond_to?(:validate!)
          result
        else
          error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
          error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
          raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
        end
      end

      # Replace an environment variable's values. Use null to remove its value for an environment (except production); delete an environment with DELETE /v1/convai/environments/{environment}.
      #
      # @param env_var_id [String]
      # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::EnvironmentVariables::Types::UpdateEnvironmentVariableRequest}.
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::EnvironmentVariableResponse]
      # @raise [ArgumentError] A required path parameter is missing or empty.
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def update(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        raise ArgumentError, 'missing keyword: :env_var_id' if params[:env_var_id].to_s.empty?
        request_body = ::Fern::EnvironmentVariables::Types::UpdateEnvironmentVariableRequest.new(params.except(:env_var_id))
        request_body.validate! if request_body.respond_to?(:validate!)
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'PATCH',
          path: "v1/convai/environment-variables/#{URI.encode_uri_component(params[:env_var_id].to_s)}",
          body: request_body.to_h.except('env_var_id'),
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::EnvironmentVariableResponse.load(body) }
          result.validate! if result.respond_to?(:validate!)
          result
        else
          error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
          error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
          raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
        end
      end

      # Delete an environment variable and its values in all environments. The delete is rejected while the latest version of an unarchived agent branch, a tool, an MCP server or the workspace conversation initiation webhook uses the variable. Archived branches and earlier versions are not checked.
      #
      # @param env_var_id [String]
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [nil]
      # @raise [ArgumentError] A required path parameter is missing or empty.
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def delete(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        raise ArgumentError, 'missing keyword: :env_var_id' if params[:env_var_id].to_s.empty?
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'DELETE',
          path: "v1/convai/environment-variables/#{URI.encode_uri_component(params[:env_var_id].to_s)}",
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        return if code.between?(200, 299)

        error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
        error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
        raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
      end
    end
  end
end
