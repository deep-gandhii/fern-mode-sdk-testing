# frozen_string_literal: true

require 'uri'

module Fern
  module Environments
    class Client
      def initialize(client:)
        @client = client
      end

      # List the workspace environments, including 'production'.
      #
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::EnvironmentsListResponse]
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def list(request_options: {}, **params)
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'GET',
          path: 'v1/convai/environments',
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::EnvironmentsListResponse.load(body) }
          result.validate! if result.respond_to?(:validate!)
          result
        else
          error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
          error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
          raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
        end
      end

      # Create a workspace environment. Variables without a value for it fall back to their production value.
      #
      # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Environments::Types::CreateEnvironmentRequest}.
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [::Fern::Types::EnvironmentResponse]
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def create(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        request_body = ::Fern::Environments::Types::CreateEnvironmentRequest.new(params)
        request_body.validate! if request_body.respond_to?(:validate!)
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'POST',
          path: 'v1/convai/environments',
          body: request_body.to_h,
          request_options: request_options,
        )
        response = @client.send(request)
        code = response.code.to_i
        if code.between?(200, 299)
          result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::EnvironmentResponse.load(body) }
          result.validate! if result.respond_to?(:validate!)
          result
        else
          error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
          error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
          raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
        end
      end

      # Delete a workspace environment and remove its values from all environment variables. 'production' cannot be deleted.
      #
      # @param environment [String] Name of the environment to delete, e.g. 'staging'.
      # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
      # @return [nil]
      # @raise [ArgumentError] A required path parameter is missing or empty.
      # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
      def delete(request_options: {}, **params)
        params = ::Fern::Internal::Types::Utils.normalize_keys(params)
        raise ArgumentError, 'missing keyword: :environment' if params[:environment].to_s.empty?
        request = ::Fern::Internal::JSON::Request.new(
          base_url: request_options[:base_url],
          method: 'DELETE',
          path: "v1/convai/environments/#{URI.encode_uri_component(params[:environment].to_s)}",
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
