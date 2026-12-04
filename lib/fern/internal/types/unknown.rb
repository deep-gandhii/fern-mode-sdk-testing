# frozen_string_literal: true

module Fern
  module Internal
    module Types
      module Unknown
        include ::Fern::Internal::Types::Type

        def coerce(value)
          value
        end
      end
    end
  end
end
