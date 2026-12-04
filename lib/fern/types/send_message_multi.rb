# frozen_string_literal: true

module Fern
  module Types
    module SendMessageMulti
      extend ::Fern::Internal::Types::Union

      member -> { ::Fern::Types::InitializeConnectionMulti }
      member -> { ::Fern::Types::InitialiseContext }
      member -> { ::Fern::Types::SendTextMulti }
      member -> { ::Fern::Types::FlushContext }
      member -> { ::Fern::Types::CloseContext }
      member -> { ::Fern::Types::CloseSocket }
      member -> { ::Fern::Types::KeepContextAlive }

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
