# frozen_string_literal: true

module Fern
  module Types
    class TicketSLASummaryResponse < ::Fern::Internal::Types::Model
      field :metric, -> { ::Fern::Types::SLAMetric }, optional: false, nullable: false
      field :duration_secs, -> { Integer }, optional: false, nullable: false
      field :started_at_unix_secs, -> { Integer }, optional: false, nullable: false
      field :due_at_unix_secs, -> { Integer }, optional: false, nullable: false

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
