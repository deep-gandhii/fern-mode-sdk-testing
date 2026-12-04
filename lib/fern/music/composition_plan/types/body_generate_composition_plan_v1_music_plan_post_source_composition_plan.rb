# frozen_string_literal: true

module Fern
  module Music
    module CompositionPlan
      module Types
        module BodyGenerateCompositionPlanV1MusicPlanPostSourceCompositionPlan
          extend ::Fern::Internal::Types::Union

          member -> { ::Fern::Types::MusicPrompt }
          member -> { ::Fern::Types::CompositionPlan }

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
end
