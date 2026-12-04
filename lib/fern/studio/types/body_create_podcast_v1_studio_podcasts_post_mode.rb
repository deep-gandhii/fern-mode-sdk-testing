# frozen_string_literal: true

module Fern
  module Studio
    module Types
      module BodyCreatePodcastV1StudioPodcastsPostMode
        extend ::Fern::Internal::Types::Union

        discriminant :type
        member -> { ::Fern::Types::PodcastConversationMode }, key: 'conversation'
        member -> { ::Fern::Types::PodcastBulletinMode }, key: 'bulletin'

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
