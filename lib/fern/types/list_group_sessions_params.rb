# frozen_string_literal: true

module Fern
  module Types
    # List scheduled group sessions for a group service in a date range.
    #
    # Group services are scheduled in advance (e.g. yoga classes, workshops) and
    # callers register against an existing session. Use this for group services;
    # use ``check_service_availability`` for appointment / rental services.
    class ListGroupSessionsParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::ListGroupSessionsParamsSmbToolType }, optional: true, nullable: false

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
