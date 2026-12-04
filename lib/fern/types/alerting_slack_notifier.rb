# frozen_string_literal: true

module Fern
  module Types
    class AlertingSlackNotifier < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::AlertingSlackNotifierType }, optional: true, nullable: false
      field :integration_type, -> { ::Fern::Types::AlertingSlackNotifierIntegrationType }, optional: true, nullable: false
      # ID of the workspace integration connection to deliver alert lifecycle notifications to. The connection's integration must have the monitoring capability and match ``integration_type``.
      field :connection_id, -> { String }, optional: false, nullable: false
      # ID of the Slack channel to post alert notifications to, e.g. ``C0123456789``. The Slack app must be a member of the channel and have the ``chat:write`` scope, or ``chat:write.public`` for public channels it has not joined.
      field :channel_id, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(connection_id, 'connection_id', min_length: 1)
        ::Fern::Validator.validate_string!(channel_id, 'channel_id', min_length: 1, max_length: 64)
      end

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
