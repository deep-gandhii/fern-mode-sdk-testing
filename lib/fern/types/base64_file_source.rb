# frozen_string_literal: true

module Fern
  module Types
    class Base64FileSource < ::Fern::Internal::Types::Model
      field :type, -> { ::Fern::Types::Base64FileSourceType }, optional: false, nullable: false
      # The name of the file, with its extension.
      field :filename, -> { String }, optional: false, nullable: false
      field :media_type, -> { ::Fern::Types::FileInputMimeType }, optional: false, nullable: false
      # The content of the file, base64-encoded.
      field :data, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(filename, 'filename', min_length: 1)
      end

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
