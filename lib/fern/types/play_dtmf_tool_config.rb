# frozen_string_literal: true

module Fern
  module Types
    # Allows the agent to play DTMF tones during a phone call.
    #
    # This tool can be used to interact with automated phone systems, such as
    # navigating phone menus, entering extensions, or inputting numeric codes.
    class PlayDtmfToolConfig < ::Fern::Internal::Types::Model
      field :system_tool_type, -> { ::Fern::Types::PlayDtmfToolConfigSystemToolType }, optional: true, nullable: false
      # Send DTMF tones as out-of-band RTP events (RFC 4733) instead of in-band audio. Only effective for SIP trunk imported numbers.
      field :use_out_of_band_dtmf, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false
      # If true, the agent will not generate further speech after playing DTMF tones. This prevents the agent's speech from interfering with IVR systems.
      field :suppress_turn_after_dtmf, -> { ::Fern::Internal::Types::Boolean }, optional: true, nullable: false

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
