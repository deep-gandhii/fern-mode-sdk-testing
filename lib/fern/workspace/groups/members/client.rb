# frozen_string_literal: true

require 'uri'

module Fern
  module Workspace
    module Groups
      module Members
        class Client
          def initialize(client:)
            @client = client
          end

          # Removes a member from the specified group. Requires `group_members_manage` permission.
          #
          # @param group_id [String] The ID of the target group.
          # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Workspace::Groups::Members::Types::BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIDMembersRemovePost}.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::DeleteWorkspaceGroupMemberResponseModel]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def remove(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :group_id' if params[:group_id].to_s.empty?
            request_body = ::Fern::Workspace::Groups::Members::Types::BodyDeleteMemberFromUserGroupV1WorkspaceGroupsGroupIDMembersRemovePost.new(params.except(:group_id))
            request_body.validate! if request_body.respond_to?(:validate!)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'POST',
              path: "v1/workspace/groups/#{URI.encode_uri_component(params[:group_id].to_s)}/members/remove",
              body: request_body.to_h.except('group_id'),
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::DeleteWorkspaceGroupMemberResponseModel.load(body) }
              result.validate! if result.respond_to?(:validate!)
              result
            else
              error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
              error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
              raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
            end
          end

          # Adds a member of your workspace to the specified group. Requires `group_members_manage` permission.
          #
          # @param group_id [String] The ID of the target group.
          # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Workspace::Groups::Members::Types::AddMemberToGroupRequest}.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::AddWorkspaceGroupMemberResponseModel]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def add(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :group_id' if params[:group_id].to_s.empty?
            request_body = ::Fern::Workspace::Groups::Members::Types::AddMemberToGroupRequest.new(params.except(:group_id))
            request_body.validate! if request_body.respond_to?(:validate!)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'POST',
              path: "v1/workspace/groups/#{URI.encode_uri_component(params[:group_id].to_s)}/members",
              body: request_body.to_h.except('group_id'),
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::AddWorkspaceGroupMemberResponseModel.load(body) }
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
