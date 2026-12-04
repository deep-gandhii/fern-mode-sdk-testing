# frozen_string_literal: true

module Fern
  module Types
    # Schedule a single instance of a group service.
    #
    # The session's duration is derived from the parent service so the assistant
    # only has to pin start time, the (optional) instructor / room, and the
    # location. Participants register separately via
    # ``register_for_group_session``.
    class ScheduleGroupSessionParams < ::Fern::Internal::Types::Model
      field :smb_tool_type, -> { ::Fern::Types::ScheduleGroupSessionParamsSmbToolType }, optional: true, nullable: false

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
