# frozen_string_literal: true

module Fern
  module Types
    module AgentAnalysisItemsOutputDataCollectionItem
      extend ::Fern::Internal::Types::Union

      discriminant :source
      member -> { ::Fern::Types::AttachedSystemDataCollectionRef }, key: 'system'
      member -> { ::Fern::Types::AttachedUserDataCollectionRef }, key: 'user'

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
