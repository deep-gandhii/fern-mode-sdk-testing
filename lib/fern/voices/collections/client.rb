# frozen_string_literal: true

require 'uri'

module Fern
  module Voices
    module Collections
      class Client
        def initialize(client:)
          @client = client
        end

        # Returns all the voice collections the user has access to, sorted by title.
        #
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::GetUserVoiceCollectionsResponseModel]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def list(request_options: {}, **params)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: 'v1/voices/collections',
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::GetUserVoiceCollectionsResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Creates a new voice collection. The caller becomes its admin.
        #
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Voices::Collections::Types::BodyCreateVoiceCollectionV1VoicesCollectionsPost}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::UserVoiceCollectionResponseModel]
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def create(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          request_body = ::Fern::Voices::Collections::Types::BodyCreateVoiceCollectionV1VoicesCollectionsPost.new(params)
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: 'v1/voices/collections',
            body: request_body.to_h,
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::UserVoiceCollectionResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Returns a voice collection the user has access to.
        #
        # @param collection_id [String] Collection ID.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::UserVoiceCollectionResponseModel]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def get(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :collection_id' if params[:collection_id].to_s.empty?
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'GET',
            path: "v1/voices/collections/#{URI.encode_uri_component(params[:collection_id].to_s)}",
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::UserVoiceCollectionResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Updates the title and icon of a voice collection. Fields that are omitted are left unchanged. Requires editor access to the collection.
        #
        # @param collection_id [String] Collection ID.
        # @param params [Hash] The request body fields, passed as keyword arguments; see {::Fern::Voices::Collections::Types::BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIDPatch}.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::UserVoiceCollectionResponseModel]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def update(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :collection_id' if params[:collection_id].to_s.empty?
          request_body = ::Fern::Voices::Collections::Types::BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIDPatch.new(params.except(:collection_id))
          request_body.validate! if request_body.respond_to?(:validate!)
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'PATCH',
            path: "v1/voices/collections/#{URI.encode_uri_component(params[:collection_id].to_s)}",
            body: request_body.to_h.except('collection_id'),
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::UserVoiceCollectionResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Deletes a voice collection. The voices in it are not deleted. Requires admin access to the collection.
        #
        # @param collection_id [String] Collection ID.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::DeleteUserVoiceCollectionResponseModel]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def delete(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :collection_id' if params[:collection_id].to_s.empty?
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'DELETE',
            path: "v1/voices/collections/#{URI.encode_uri_component(params[:collection_id].to_s)}",
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::DeleteUserVoiceCollectionResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Adds a voice to a voice collection. Adding a voice that is already in the collection succeeds without changes. Requires editor access to the collection.
        #
        # @param collection_id [String] Collection ID.
        # @param voice_id [String] Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::AddVoiceToUserVoiceCollectionResponseModel]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def add_voice(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :collection_id' if params[:collection_id].to_s.empty?
          raise ArgumentError, 'missing keyword: :voice_id' if params[:voice_id].to_s.empty?
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'POST',
            path: "v1/voices/collections/#{URI.encode_uri_component(params[:collection_id].to_s)}/voice/#{URI.encode_uri_component(params[:voice_id].to_s)}",
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::AddVoiceToUserVoiceCollectionResponseModel.load(body) }
            result.validate! if result.respond_to?(:validate!)
            result
          else
            error_class = ::Fern::Errors::ResponseError.subclass_for_code(code)
            error_body = ::Fern::Errors::ResponseError.load_body(response.body, { 422 => ::Fern::Types::HTTPValidationError }[code])
            raise error_class.new(response.body, code: code, body: error_body, headers: response.to_hash)
          end
        end

        # Removes a voice from a voice collection. The voice itself is not deleted. Requires editor access to the collection.
        #
        # @param collection_id [String] Collection ID.
        # @param voice_id [String] Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.
        # @param request_options [Hash] Per-request overrides (`:base_url`, headers, timeout and retries).
        # @return [::Fern::Types::RemoveVoiceFromUserVoiceCollectionResponseModel]
        # @raise [ArgumentError] A required path parameter is missing or empty.
        # @raise [::Fern::Errors::ResponseError] The API answered with a non-2xx status.
        def remove_voice(request_options: {}, **params)
          params = ::Fern::Internal::Types::Utils.normalize_keys(params)
          raise ArgumentError, 'missing keyword: :collection_id' if params[:collection_id].to_s.empty?
          raise ArgumentError, 'missing keyword: :voice_id' if params[:voice_id].to_s.empty?
          request = ::Fern::Internal::JSON::Request.new(
            base_url: request_options[:base_url],
            method: 'DELETE',
            path: "v1/voices/collections/#{URI.encode_uri_component(params[:collection_id].to_s)}/voice/#{URI.encode_uri_component(params[:voice_id].to_s)}",
            request_options: request_options,
          )
          response = @client.send(request)
          code = response.code.to_i
          if code.between?(200, 299)
            result = ::Fern::Internal::Http::ResponseBody.decode(response) { |body| ::Fern::Types::RemoveVoiceFromUserVoiceCollectionResponseModel.load(body) }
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
