# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class DubbingLanguageOutputsTest < Minitest::Test
  def test_round_trip
    wire = { 'lossless_audio' => 'test-value', 'subtitles' => 'test-value' }

    instance = ::Fern::Types::DubbingLanguageOutputs.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
