# frozen_string_literal: true

module Fern
  module Types
    class GetWorkspaceSecretsResponseModel < ::Fern::Internal::Types::Model
      field :secrets, -> { ::Fern::Internal::Types::Array[::Fern::Types::ConvAiWorkspaceStoredSecretConfig] }, optional: false, nullable: false
      # Cursor for fetching the next page of secrets
      field :next_cursor, -> { String }, optional: true, nullable: true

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
