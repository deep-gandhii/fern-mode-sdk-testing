# frozen_string_literal: true

module Fern
  module Types
    # Signed, time-limited download URLs for a language target's outputs.
    class DubbingLanguageOutputs < ::Fern::Internal::Types::Model
      # Signed URL for the dubbed lossless audio track, in FLAC. The link expires one hour after it is issued; re-read the language target for a fresh one.
      field :lossless_audio, -> { String }, optional: true, nullable: true
      # Signed URL for the translated lines as WebVTT subtitles, timed to the source speech. Null when none are available, such as for languages dubbed before subtitles were produced. The link expires one hour after it is issued.
      field :subtitles, -> { String }, optional: true, nullable: true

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
