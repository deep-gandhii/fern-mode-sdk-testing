# frozen_string_literal: true

module Fern
  module Types
    class SayNodeLiteralMessageOutput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::SayNodeLiteralMessageOutputType }, optional: false, nullable: false
      # Exact text spoken by the agent. Supports `{{variable_name}}` dynamic variable placeholders.
      field :text, -> { String }, optional: false, nullable: false
      # Translations of `text`, keyed by language code. When the conversation language has an entry, its value is spoken instead of `text`.
      field :text_translations, -> { ::Fern::Internal::Types::Hash[String, ::Fern::Types::TranslatedString] }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(text, 'text', min_length: 1)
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
