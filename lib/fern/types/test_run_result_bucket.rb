# frozen_string_literal: true

module Fern
  module Types
    class TestRunResultBucket < ::Fern::Internal::Types::Model
      field :test_run_ids, -> { ::Fern::Internal::Types::Array[String] }, optional: false, nullable: false
      # Short one-line title for this bucket
      field :title, -> { String }, optional: false, nullable: false
      # Short summary of why the test runs in this bucket passed or failed
      field :reason, -> { String }, optional: false, nullable: false
      field :status, -> { ::Fern::Types::TestRunStatus }, optional: false, nullable: false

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
