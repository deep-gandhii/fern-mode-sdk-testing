# frozen_string_literal: true

module Fern
  module Types
    class OTelResourceSpans < ::Fern::Internal::Types::Model
      field :resource, -> { ::Fern::Types::OTelResource }, optional: false, nullable: false
      field :scope_spans, -> { ::Fern::Internal::Types::Array[::Fern::Types::OTelScopeSpans] }, optional: false, nullable: false, api_name: 'scopeSpans'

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
