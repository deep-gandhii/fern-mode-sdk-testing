# frozen_string_literal: true

module Fern
  module Types
    class FileContentPart < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::FileContentPartType }, optional: false, nullable: false
      field :source, -> { ::Fern::Types::FileContentPartSource }, optional: false, nullable: false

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
