# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class AgentResponseTest < Minitest::Test
  def test_round_trip
    wire = { 'type' => 'agent_response', 'event_id' => 1, 'content' => 'test-value', 'is_final' => true }

    instance = ::Fern::Types::AgentResponse.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
