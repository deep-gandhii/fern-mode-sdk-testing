# frozen_string_literal: true

module Fern
  module Types
    class TransferToAgentToolResultErrorModel < ::Fern::Internal::Types::Model
      field :result_type, -> { ::Fern::Types::TransferToAgentToolResultErrorModelResultType }, optional: true, nullable: false
      field :status, -> { ::Fern::Types::TransferToAgentToolResultErrorModelStatus }, optional: true, nullable: false
      field :from_agent, -> { String }, optional: false, nullable: false
      field :error, -> { String }, optional: false, nullable: false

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
