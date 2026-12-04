# frozen_string_literal: true

module Fern
  module Types
    class LanguagePresetOutput < ::Fern::Internal::Types::Model
      field :overrides, -> { ::Fern::Types::ConversationConfigClientOverrideOutput }, optional: false, nullable: false
      # The translation of the first message
      field :first_message_translation, -> { ::Fern::Types::LanguagePresetTranslation }, optional: true, nullable: false
      # The translation of the soft timeout message
      field :soft_timeout_translation, -> { ::Fern::Types::LanguagePresetTranslation }, optional: true, nullable: false
      # The translation of the noisy environment message
      field :noisy_environment_message_translation, -> { ::Fern::Types::LanguagePresetTranslation }, optional: true, nullable: false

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
