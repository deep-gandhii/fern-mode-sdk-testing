# frozen_string_literal: true

module Fern
  module TextToDialogue
    module Types
      module BodyTextToDialogueMultiVoiceStreamingV1TextToDialogueStreamPostApplyTextNormalization
        extend ::Fern::Internal::Types::Enum

        AUTO = :auto
        ON = :on
        OFF = :off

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
end
