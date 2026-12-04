# frozen_string_literal: true

require 'uri'

module Fern
  module Agents
    module AnalysisItems
      module DependentAgents
        class Client
          def initialize(client:)
            @client = client
          end

          # Get a list of agents (and branches) that reference this analysis item.
          #
          # @param analysis_item_id [String] ID of the requested analysis item.
          # @param page_size [Integer, nil] How many documents to return at maximum. Can not exceed 100, defaults to 30.
          # @param cursor [String, nil] Used for fetching next page. Cursor is returned in the response.
          # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
          # @return [::Fern::Types::GetAnalysisItemDependentAgentsResponseModel]
          # @raise [ArgumentError] A required path parameter is missing or empty.
          # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
          def get(request_options: {}, **params)
            params = ::Fern::Internal::Types::Utils.normalize_keys(params)
            raise ArgumentError, 'missing keyword: :analysis_item_id' if params[:analysis_item_id].to_s.empty?
            query_params = {}
            query_params['page_size'] = params[:page_size] if params.key?(:page_size)
            query_params['cursor'] = params[:cursor] if params.key?(:cursor)
            request = ::Fern::Internal::JSON::Request.new(
              base_url: request_options[:base_url],
              method: 'GET',
              path: "v1/convai/analysis-items/#{URI.encode_uri_component(params[:analysis_item_id].to_s)}/dependent-agents",
              query: query_params,
              request_options: request_options,
            )
            response = @client.send(request)
            code = response.code.to_i
            if code.between?(200, 299)
              result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::GetAnalysisItemDependentAgentsResponseModel.load(body) }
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
