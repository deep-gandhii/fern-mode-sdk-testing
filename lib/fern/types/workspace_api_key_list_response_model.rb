# frozen_string_literal: true

module Fern
  module Types
    class WorkspaceAPIKeyListResponseModel < ::Fern::Internal::Types::Model
      field :api_keys, -> { ::Fern::Internal::Types::Array[::Fern::Types::WorkspaceAPIKeyResponseModel] }, optional: false, nullable: false, api_name: 'api-keys'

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
