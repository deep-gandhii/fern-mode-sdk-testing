# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class AgentReasoningResponsePartClientEventTest < Minitest::Test
  def test_round_trip
    wire = { 'reasoning_response_part' => { 'text' => 'test-value', 'type' => 'start', 'event_id' => 1 }, 'type' => 'agent_reasoning_response_part' }

    instance = ::Fern::Types::AgentReasoningResponsePartClientEvent.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
