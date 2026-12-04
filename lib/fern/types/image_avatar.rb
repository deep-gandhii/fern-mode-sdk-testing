# frozen_string_literal: true

module Fern
  module Types
    class ImageAvatar < ::Fern::Internal::Types::Model
      # The type of the avatar
      field :type, -> { ::Fern::Types::ImageAvatarType }, optional: true, nullable: false
      # The URL of the avatar
      field :url, -> { String }, optional: true, nullable: false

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
