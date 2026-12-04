# frozen_string_literal: true

module Fern
  module Types
    module GetPronunciationDictionaryWithRulesResponseModelRulesItem
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::PronunciationDictionaryAliasRuleResponseModel }, key: 'alias'
      member -> { ::Fern::Types::PronunciationDictionaryPhonemeRuleResponseModel }, key: 'phoneme'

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
