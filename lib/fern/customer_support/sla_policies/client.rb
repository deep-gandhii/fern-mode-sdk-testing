# frozen_string_literal: true

require 'uri'

module Fern
  module CustomerSupport
    module SLAPolicies
      class Client
        def initialize(client:)
          @client = client
        end

        # List ticket SLA policies for the workspace, newest first.
        #
        # @param include_archived [Boolean, nil] Whether to include archived SLA policies.
        # @param page_size [Integer, nil] Number of ticket SLA policies to return.
        # @param cursor [String, nil] Used for fetching next page. Cursor is returned in the response.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::PaginatedResultTicketSLAPolicyResponse]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def list(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          query_params = {}
          query_params['include_archived'] = params[:include_archived] if params.key?(:include_archived)
          query_params['page_size'] = params[:page_size] if params.key?(:page_size)
          query_params['cursor'] = params[:cursor] if params.key?(:cursor)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: 'v1/support/sla-policies',
            query: query_params,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::PaginatedResultTicketSLAPolicyResponse.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Create a ticket SLA policy for the workspace. Requires support write permission.
        #
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::CustomerSupport::SLAPolicies::Types::CreateTicketSLAPolicyRequest}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::TicketSLAPolicyResponse]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def create(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          request_body = ::Fern::CustomerSupport::SLAPolicies::Types::CreateTicketSLAPolicyRequest.new(params)
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/support/sla-policies',
            body: request_body.to_h,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::TicketSLAPolicyResponse.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Get a ticket SLA policy for the workspace.
        #
        # @param policy_id [String]
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::TicketSLAPolicyResponse]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def get(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :policy_id' if params[:policy_id].to_s.empty?
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: "v1/support/sla-policies/#{URI.encode_uri_component(params[:policy_id].to_s)}",
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::TicketSLAPolicyResponse.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Update a ticket SLA policy, including archiving or restoring it. Requires support write permission.
        #
        # @param policy_id [String]
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::CustomerSupport::SLAPolicies::Types::UpdateTicketSLAPolicyRequest}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::TicketSLAPolicyResponse]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def update(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :policy_id' if params[:policy_id].to_s.empty?
          request_body = ::Fern::CustomerSupport::SLAPolicies::Types::UpdateTicketSLAPolicyRequest.new(params.except(:policy_id))
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'PATCH',
            path: "v1/support/sla-policies/#{URI.encode_uri_component(params[:policy_id].to_s)}",
            body: request_body.to_h.except('policy_id'),
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::TicketSLAPolicyResponse.load(body) }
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
