# frozen_string_literal: true

module Fern
  module Types
    class GetTestSuiteInvocationResponseModel < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      # The user-provided name of the test invocation, if one was set.
      field :name, -> { String }, optional: true, nullable: true
      field :agent_id, -> { String }, optional: true, nullable: true
      field :branch_id, -> { String }, optional: true, nullable: true
      field :version_id, -> { String }, optional: true, nullable: true
      field :ran_against_draft, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      field :created_at, -> { Integer }, optional: true, nullable: false
      field :folder_id, -> { String }, optional: true, nullable: true
      field :repeat_count, -> { Integer }, optional: true, nullable: false
      field :cancelled, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # None when repeat_count==1 (no bucketing). Otherwise tracks bucketing lifecycle.
      field :bucketing_status, -> { ::Fern::Types::BucketingStatus }, optional: true, nullable: true
      field :result_groups, -> { ::Fern::Internal::Types::Array[::Fern::Types::TestRunResultSummary] }, optional: true, nullable: false
      field :test_runs, -> { ::Fern::Internal::Types::Array[::Fern::Types::UnitTestRunResponseModel] }, optional: false, nullable: false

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
