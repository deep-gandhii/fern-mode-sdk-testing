# frozen_string_literal: true

module Fern
  module Workspace
    module Analytics
      module Requests
        class Client
          def initialize(client:)
            @client = client
          end

          # Returns a list of API requests. Supports filtering by time range, column filters, and search terms. At least one of start_time or end_time must be provided. An optional sort parameter controls timestamp ordering. Results are ordered by timestamp. Descending if end_time is used, ascending if start_time is used. The response is a tabular structure with columns, column_types, column_units, and rows.
          #
          # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Workspace::Analytics::Requests::Types::BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPost}.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::WorkspaceAnalyticsQueryResponseModel]
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def get(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            request_body = ::Fern::Workspace::Analytics::Requests::Types::BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPost.new(params)
            request_body.validate! if request_body.respond_to?(:validate!)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'POST',
              path: 'v1/workspace/analytics/requests',
              body: request_body.to_h,
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::WorkspaceAnalyticsQueryResponseModel.load(body) }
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
