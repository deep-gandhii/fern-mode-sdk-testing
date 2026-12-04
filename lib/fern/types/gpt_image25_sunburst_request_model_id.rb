# frozen_string_literal: true

module Fern
  module Types
    module GptImage25SunburstRequestModelID
      extend ::Fern::Internal::Types::Enum

      GPT_IMAGE_2_5_SUNBURST = :'gpt-image-2.5-sunburst'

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
