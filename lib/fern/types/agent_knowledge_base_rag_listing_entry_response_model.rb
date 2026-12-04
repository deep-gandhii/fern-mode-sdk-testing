# frozen_string_literal: true

module Fern
  module Types
    class AgentKnowledgeBaseRagListingEntryResponseModel < ::Fern::Internal::Types::Model
      # ID of the document or folder.
      field :id, -> { String }, optional: false, nullable: false
      # Name of the document or folder.
      field :name, -> { String }, optional: false, nullable: false
      # Whether the entry is a folder.
      field :is_folder, -> { ::Fern::Internal::Types::Boolean }, optional: false, nullable: false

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
