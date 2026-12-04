# frozen_string_literal: true

module Fern
  module Dubbing
    module Project
      module Types
        module BodyCreateDubbingProjectV1DubbingProjectPostModelID
          extend ::Fern::Internal::Types::Union

          member -> { ::Fern::Dubbing::Project::Types::ModelIDZero }
          member -> { String }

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
