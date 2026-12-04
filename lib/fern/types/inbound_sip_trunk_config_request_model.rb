# frozen_string_literal: true

module Fern
  module Types
    class InboundSipTrunkConfigRequestModel < ::Fern::Internal::Types::Model
      # List of IP addresses that are allowed to use the trunk. Each item in the list can be an individual IP address or a Classless Inter-Domain Routing notation representing a CIDR block.
      field :allowed_addresses, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
      # List of phone numbers that are allowed to use the trunk.
      field :allowed_numbers, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
      field :media_encryption, -> { ::Fern::Types::SipMediaEncryptionEnum }, optional: true, nullable: false
      # Optional digest authentication credentials (username/password).
      field :credentials, -> { ::Fern::Types::SipTrunkCredentialsRequestModel }, optional: true, nullable: true
      # Domains of remote SIP servers used to validate TLS certificates.
      field :remote_domains, -> { ::Fern::Internal::Types::Array[String] }, optional: true, nullable: true
      # Map of dynamic variable name to header name for attributes_to_headers
      field :attributes_to_headers, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: true, nullable: false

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
