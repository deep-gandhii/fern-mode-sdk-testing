# frozen_string_literal: true

module Fern
  module Types
    class AgentResponse < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::Type1 }, optional: false, nullable: false
      field :event_id, -> { Integer }, optional: false, nullable: false
      field :content, -> { String }, optional: true, nullable: false
      field :is_final, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
