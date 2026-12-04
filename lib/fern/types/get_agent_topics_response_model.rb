# frozen_string_literal: true

module Fern
  module Types
    class GetAgentTopicsResponseModel < ::Fern::Internal::Types::Model
      field :topics, -> { ::Fern::Internal::Types::Array[::Fern::Types::AgentTopicResponseModel] }, optional: false, nullable: false
      field :window_start_unix_secs, -> { Integer }, optional: false, nullable: false
      field :window_end_unix_secs, -> { Integer }, optional: false, nullable: false
      # Number of daily topic-discovery runs the returned metrics were summed over.
      field :aggregated_run_count, -> { Integer }, optional: true, nullable: false
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :next_cursor, -> { String }, optional: true, nullable: true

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
