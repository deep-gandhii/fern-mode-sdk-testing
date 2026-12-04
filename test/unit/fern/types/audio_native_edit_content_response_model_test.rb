# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class AudioNativeEditContentResponseModelTest < Minitest::Test
  def test_round_trip
    wire = { 'project_id' => 'test-value', 'converting' => true, 'publishing' => true, 'html_snippet' => 'test-value' }

    instance = ::Fern::Types::AudioNativeEditContentResponseModel.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
