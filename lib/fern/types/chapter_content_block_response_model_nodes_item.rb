# frozen_string_literal: true

module Fern
  module Types
    module ChapterContentBlockResponseModelNodesItem
      extend ::Fern::Internal::Types::Union

      discriminant :type
      member -> { ::Fern::Types::ChapterContentBlockTtsNodeResponseModel }, key: 'tts_node'
      member -> { ::Fern::Types::ChapterContentBlockExtendableNodeResponseModel }, key: '_other'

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
