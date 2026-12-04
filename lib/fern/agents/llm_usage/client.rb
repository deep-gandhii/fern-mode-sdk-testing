# frozen_string_literal: true

require 'uri'

module Fern
  module Agents
    module LlmUsage
      class Client
        def initialize(client:)
          @client = client
        end

        # Calculates expected number of LLM tokens needed for the specified agent.
        #
        # @param agent_id [String]
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Agents::LlmUsage::Types::LlmUsageCalculatorRequestModel}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::LlmUsageCalculatorResponseModel]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def calculate_for_agent(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :agent_id' if params[:agent_id].to_s.empty?
          request_body = ::Fern::Agents::LlmUsage::Types::LlmUsageCalculatorRequestModel.new(params.except(:agent_id))
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: "v1/convai/agent/#{URI.encode_uri_component(params[:agent_id].to_s)}/llm-usage/calculate",
            body: request_body.to_h.except('agent_id'),
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::LlmUsageCalculatorResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Returns a list of LLM models and the expected cost for using them based on the provided values.
        #
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Agents::LlmUsage::Types::LlmUsageCalculatorPublicRequestModel}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::LlmUsageCalculatorResponseModel]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def calculate(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          request_body = ::Fern::Agents::LlmUsage::Types::LlmUsageCalculatorPublicRequestModel.new(params)
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/convai/llm-usage/calculate',
            body: request_body.to_h,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::LlmUsageCalculatorResponseModel.load(body) }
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
