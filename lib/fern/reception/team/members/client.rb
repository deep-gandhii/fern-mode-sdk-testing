# frozen_string_literal: true

require 'uri'

module Fern
  module Reception
    module Team
      module Members
        class Client
          def initialize(client:)
            @client = client
          end

          # List the workspace's members, suspended members last.
          #
          # @param xi_workspace_id [String] The customer workspace a reseller's API key acts on.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [Array<::Fern::Types::ReceptionTeamMemberResponse>]
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def list(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            headers = {}
            headers['xi-workspace-id'] = ::Fern::Internal::Types::Utils.simple_param(params[:xi_workspace_id]) if params.key?(:xi_workspace_id)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'GET',
              path: 'v1/reception/team/members',
              headers: headers,
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Internal::Types::Array[::Fern::Types::ReceptionTeamMemberResponse].coerce(::JSON.parse(body, symbolize_names: false)) }
              result&.each { |item| item.validate! if item.respond_to?(:validate!) }
              result
            else
              error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
              error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
              raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
            end
          end

          # Promote a member to admin or demote an admin to member.
          #
          # @param user_id [String] User ID of the member to update
          # @param xi_workspace_id [String] The customer workspace a reseller's API key acts on.
          # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Reception::Team::Members::Types::BodySmbUpdateTeamMemberRole}.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [Hash{String => String}]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def update_role(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :user_id' if params[:user_id].to_s.empty?
            headers = {}
            headers['xi-workspace-id'] = ::Fern::Internal::Types::Utils.simple_param(params[:xi_workspace_id]) if params.key?(:xi_workspace_id)
            request_body = ::Fern::Reception::Team::Members::Types::BodySmbUpdateTeamMemberRole.new(params.except(:user_id, :xi_workspace_id))
            request_body.validate! if request_body.respond_to?(:validate!)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'PATCH',
              path: "v1/reception/team/members/#{URI.encode_uri_component(params[:user_id].to_s)}",
              body: request_body.to_h.except('user_id', 'xi-workspace-id'),
              headers: headers,
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Internal::Types::Hash[String, String].coerce(::JSON.parse(body, symbolize_names: false)) }
            else
              error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
              error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
              raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
            end
          end

          # Remove a member from the workspace. Their seat goes to a suspended member, if any.
          #
          # @param user_id [String] User ID of the member to remove
          # @param xi_workspace_id [String] The customer workspace a reseller's API key acts on.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [Hash{String => String}]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def remove(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :user_id' if params[:user_id].to_s.empty?
            headers = {}
            headers['xi-workspace-id'] = ::Fern::Internal::Types::Utils.simple_param(params[:xi_workspace_id]) if params.key?(:xi_workspace_id)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'DELETE',
              path: "v1/reception/team/members/#{URI.encode_uri_component(params[:user_id].to_s)}",
              headers: headers,
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Internal::Types::Hash[String, String].coerce(::JSON.parse(body, symbolize_names: false)) }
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
