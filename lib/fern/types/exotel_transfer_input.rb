# frozen_string_literal: true

module Fern
  module Types
    class ExotelTransferInput < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::ExotelTransferInputType }, optional: true, nullable: false
      field :config, -> { ::Fern::Types::ExotelTransferInputConfig }, optional: false, nullable: false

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
