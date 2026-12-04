# frozen_string_literal: true

module Fern
  module Types
    class TicketSLAPolicyTargetOutput < ::Fern::Internal::Types::Model
      field :metric, -> { ::Fern::Types::SLAMetric }, optional: false, nullable: false
      field :priority, -> { ::Fern::Types::TicketPriority }, optional: false, nullable: true
      field :duration_secs, -> { Integer }, optional: false, nullable: false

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
