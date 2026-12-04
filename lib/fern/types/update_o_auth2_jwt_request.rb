# frozen_string_literal: true

module Fern
  module Types
    class UpdateOAuth2JwtRequest < ::Fern::Internal::Types::Model
      field :auth_type, -> { ::Fern::Types::UpdateOAuth2JwtRequestAuthType }, optional: true, nullable: false
      field :provider, -> { String }, optional: true, nullable: true
      field :algorithm, -> { ::Fern::Types::UpdateOAuth2JwtRequestAlgorithm }, optional: true, nullable: true
      field :key_id, -> { String }, optional: true, nullable: true
      field :issuer, -> { String }, optional: true, nullable: true
      field :audience, -> { String }, optional: true, nullable: true
      field :subject, -> { String }, optional: true, nullable: true
      field :expiration_seconds, -> { Integer }, optional: true, nullable: true
      field :extra_params, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: true, nullable: true
      field :scopes, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
      field :token_response_field, -> { ::Fern::Types::UpdateOAuth2JwtRequestTokenResponseField }, optional: true, nullable: true
      field :jwt_usage, -> { ::Fern::Types::UpdateOAuth2JwtRequestJwtUsage }, optional: true, nullable: true
      field :extra_headers, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: true, nullable: true
      field :secret_key, -> { String }, optional: true, nullable: true

      def validate!
        ::Fern::Validator.validate_integer!(expiration_seconds, 'expiration_seconds', min: 60, max: 86_400)
      end

      def self.load(str)
        coerce(::JSON.parse(str, symbolize_names: true))
      end

      def self.dump(value)
        coerced = coerce(value)
        ::JSON.generate(coerced.nil? || !coerced.respond_to?(:to_h) ? coerced : coerced.to_h)
      end
    end
  end
end
