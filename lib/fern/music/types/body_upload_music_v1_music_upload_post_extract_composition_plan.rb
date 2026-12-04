# frozen_string_literal: true

module Fern
  module Music
    module Types
      module BodyUploadMusicV1MusicUploadPostExtractCompositionPlan
        extend ::Fern::Internal::Types::Union

        member -> { ::Fern::Internal::Types::Boolean }
        member -> { ::Fern::Types::MusicModelID }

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
end
