# frozen_string_literal: true

module Fern
  module Types
    module ExportOptions
      extend ::Fern::Internal::Types::Union

      discriminant :format
      member -> { ::Fern::Types::DocxExportOptions }, key: 'docx'
      member -> { ::Fern::Types::HTMLExportOptions }, key: 'html'
      member -> { ::Fern::Types::PdfExportOptions }, key: 'pdf'
      member -> { ::Fern::Types::SegmentedJSONExportOptions }, key: 'segmented_json'
      member -> { ::Fern::Types::SrtExportOptions }, key: 'srt'
      member -> { ::Fern::Types::TxtExportOptions }, key: 'txt'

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
