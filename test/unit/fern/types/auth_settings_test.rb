# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class AuthSettingsTest < Minitest::Test
  def test_round_trip
    wire = { 'enable_auth' => true, 'allowlist' => [{ 'hostname' => 'test-value' }], 'require_origin_header' => true, 'shareable_token' => 'test-value' }

    instance = ::Fern::Types::AuthSettings.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
