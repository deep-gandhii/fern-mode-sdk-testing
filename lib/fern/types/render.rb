# frozen_string_literal: true

module Fern
  module Types
    class Render < ::Fern::Internal::Types::Model
      field :id, -> { String }, optional: false, nullable: false
      field :version, -> { Integer }, optional: false, nullable: false
      field :language, -> { String }, optional: false, nullable: true
      field :type, -> { ::Fern::Types::RenderType }, optional: false, nullable: false
      field :media_ref, -> { ::Fern::Types::DubbingMediaReference }, optional: false, nullable: false
      field :status, -> { ::Fern::Types::RenderStatus }, optional: false, nullable: false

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
