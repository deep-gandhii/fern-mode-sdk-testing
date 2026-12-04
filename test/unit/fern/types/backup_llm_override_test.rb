# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class BackupLlmOverrideTest < Minitest::Test
  def test_round_trip
    wire = { 'preference' => 'override', 'order' => ['gpt-4o-mini'] }

    instance = ::Fern::Types::BackupLlmOverride.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
