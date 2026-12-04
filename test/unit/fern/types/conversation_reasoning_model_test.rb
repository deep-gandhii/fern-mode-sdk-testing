# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class ConversationReasoningModelTest < Minitest::Test
  def test_round_trip
    wire = { 'summary' => 'test-value', 'provider_redact' => true }

    instance = ::Fern::Types::ConversationReasoningModel.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
