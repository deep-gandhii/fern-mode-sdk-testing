# frozen_string_literal: true

module Fern
  module Types
    module AsrProvider
      extend ::Fern::Internal::Types::Enum

      ELEVENLABS = :elevenlabs
      SCRIBE_REALTIME = :scribe_realtime
      SCRIBE_V2_TURBO = :scribe_v2_turbo
      SCRIBE_V3_LIVE = :scribe_v3_live
      SCRIBE_V3_LIVE_MEDICAL = :scribe_v3_live_medical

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
