# frozen_string_literal: true

module Fern
  module Music
    module CompositionPlan
      class Client
        def initialize(client:)
          @client = client
        end

        # Create a composition plan for music generation. Usage of this endpoint does not cost any credits but is subject to rate limiting depending on your tier.
        #
        # @param enable_logging [Boolean, nil] When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Music::CompositionPlan::Types::BodyGenerateCompositionPlanV1MusicPlanPost}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Music::CompositionPlan::Types::CreateCompositionPlanResponse]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def create(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          query_params = {}
          query_params['enable_logging'] = params[:enable_logging] if params.key?(:enable_logging)
          request_body = ::Fern::Music::CompositionPlan::Types::BodyGenerateCompositionPlanV1MusicPlanPost.new(params.except(:enable_logging))
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/music/plan',
            query: query_params,
            body: request_body.to_h.except('enable_logging'),
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Music::CompositionPlan::Types::CreateCompositionPlanResponse.load!(body) }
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
