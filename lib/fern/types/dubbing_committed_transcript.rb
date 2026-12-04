# frozen_string_literal: true

module Fern
  module Types
    class DubbingCommittedTranscript < ::Fern::Internal::Types::Model
      field :message_type, -> { ::Fern::Types::DubbingCommittedTranscriptMessageType }, optional: false, nullable: false
      field :text, -> { String }, optional: false, nullable: false
      field :segment_id, -> { String }, optional: false, nullable: false
      field :start_s, -> { Float }, optional: false, nullable: false
      field :end_s, -> { Float }, optional: false, nullable: false
      field :speaker_id, -> { String }, optional: false, nullable: false

      def validate!
        ::Fern::Validator.validate_string!(text, 'text', min_length: 1)
        ::Fern::Validator.validate_string!(segment_id, 'segment_id', min_length: 1)
        Validator.validate_number!(start_s, 'start_s', min: 0)
        Validator.validate_number!(end_s, 'end_s', min: 0)
        ::Fern::Validator.validate_string!(speaker_id, 'speaker_id', min_length: 1)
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
