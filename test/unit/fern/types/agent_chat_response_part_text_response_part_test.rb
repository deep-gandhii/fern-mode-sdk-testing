# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class AgentChatResponsePartTextResponsePartTest < Minitest::Test
  def test_round_trip
    wire = { 'text' => 'test-value', 'type' => 'start', 'event_id' => 1, 'response_id' => 'test-value' }

    instance = ::Fern::Types::AgentChatResponsePartTextResponsePart.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
