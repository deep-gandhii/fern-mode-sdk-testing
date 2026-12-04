# frozen_string_literal: true

module Fern
  module Types
    class PodcastBulletinMode < ::Fern::Internal::Types::Model
      # The type of podcast to create.
      field :type, -> { ::Fern::Types::PodcastBulletinModeType }, optional: false, nullable: false
      field :bulletin, -> { ::Fern::Types::PodcastBulletinModeData }, optional: false, nullable: false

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
