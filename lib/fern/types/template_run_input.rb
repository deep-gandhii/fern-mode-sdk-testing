# frozen_string_literal: true

module Fern
  module Types
    module TemplateRunInput
      extend ::Fern::Internal::Types::Union

      member -> { String }
      member -> { ::Fern::Internal::Types::Boolean }
      member -> { Integer }
      member -> { Float }
      member -> { ::Fern::Types::TemplateInputReference }
      member -> { ::Fern::Internal::Types::Array[::Fern::Types::TemplateRunInputElement] }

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
