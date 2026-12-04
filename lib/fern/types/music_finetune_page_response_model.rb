# frozen_string_literal: true

module Fern
  module Types
    class MusicFinetunePageResponseModel < ::Fern::Internal::Types::Model
      # The finetunes in this page.
      field :finetunes, -> { ::Fern::Internal::Types::Array[::Fern::Types::MusicFinetuneResponseModel] }, optional: false, nullable: false
      # Cursor to pass as `cursor` to fetch the next page; `null` when there are no more results.
      field :next_cursor, -> { String }, optional: false, nullable: true
      # Whether more finetunes are available beyond this page.
      field :has_more, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false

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
