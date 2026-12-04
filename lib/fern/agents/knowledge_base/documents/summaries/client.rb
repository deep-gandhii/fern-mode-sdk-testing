# frozen_string_literal: true

module Fern
  module Agents
    module KnowledgeBase
      module Documents
        module Summaries
          class Client
            def initialize(client:)
              @client = client
            end

            # Gets multiple knowledge base document summaries by their IDs.
            #
            # @param document_ids [Array<String>] The ids of knowledge base documents.
            # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
            # @return [Hash{String => ::Fern::Agents::KnowledgeBase::Documents::Summaries::Types::GetSummariesResponse}]
            # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
            def get(request_options: {}, **params)
              params = ::Fern::Internal::Types::Utils.normalize_keys(params)
              query_params = {}
              query_params['document_ids'] = params[:document_ids] if params.key?(:document_ids)
              request = ::Fern::Internal::JSON::Request.new(
                base_url: request_options[:base_url],
                method: 'GET',
                path: 'v1/convai/knowledge-base/summaries',
                query: query_params,
                request_options: request_options,
              )
              response = @client.send(request)
              code = response.code.to_i
              if code.between?(200, 299)
                ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Internal::Types::Hash[String, ::Fern::Agents::KnowledgeBase::Documents::Summaries::Types::GetSummariesResponse].coerce(::JSON.parse(body, symbolize_names: false)) }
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
end
