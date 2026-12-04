# frozen_string_literal: true

module Fern
  module Types
    class OutboundSipTrunkConfigRequestModel < ::Fern::Internal::Types::Model
      # Hostname or IP the SIP INVITE is sent to.
      field :address, -> { String }, optional: false, nullable: false
      field :transport, -> { ::Fern::Types::SipTrunkTransportEnum }, optional: true, nullable: false
      field :media_encryption, -> { ::Fern::Types::SipMediaEncryptionEnum }, optional: true, nullable: false
      # SIP X-* headers for INVITE request. These headers are sent as-is and may help identify this call.
      field :headers, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: true, nullable: false
      # Map of dynamic variable name to header name for attributes_to_headers
      field :attributes_to_headers, -> { ::Fern::Internal::Types::Hash[String, String] }, optional: true, nullable: false
      # Optional digest authentication credentials (username/password). If not provided, ACL authentication is assumed.
      field :credentials, -> { ::Fern::Types::SipTrunkCredentialsRequestModel }, optional: true, nullable: false
      # Media codecs that should be offered in the SDP for outbound calls. If empty, all supported codecs are offered.
      field :enabled_codecs, -> { ::Fern::Internal::Types::Array[::Fern::Types::MediaCodec] }, optional: true, nullable: false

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
