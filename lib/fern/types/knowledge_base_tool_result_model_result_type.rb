# frozen_string_literal: true

module Fern
  module Types
    module KnowledgeBaseToolResultModelResultType
      extend ::Fern::Internal::Types::Enum

      KNOWLEDGE_BASE_SUCCESS = :knowledge_base_success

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
