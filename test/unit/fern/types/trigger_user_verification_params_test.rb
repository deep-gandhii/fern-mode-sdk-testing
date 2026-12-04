# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class TriggerUserVerificationParamsTest < Minitest::Test
  def test_round_trip
    wire = { 'smb_tool_type' => 'trigger_user_verification' }

    instance = ::Fern::Types::TriggerUserVerificationParams.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
