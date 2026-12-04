# frozen_string_literal: true

module Fern
  module Types
    class AlertingSlackNotifierResponse < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::AlertingSlackNotifierResponseType }, optional: true, nullable: false
      field :integration_type, -> { ::Fern::Types::AlertingSlackNotifierResponseIntegrationType }, optional: true, nullable: false
      field :connection_id, -> { String }, optional: false, nullable: false
      field :channel_id, -> { String }, optional: false, nullable: false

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
