# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class UpdateTestSuiteInvocationRequestModelTest < Minitest::Test
  def test_round_trip
    wire = { 'name' => 'test-value' }

    instance = ::Fern::Agents::Tests::Invocations::Types::UpdateTestSuiteInvocationRequestModel.new(wire)

    assert_equal(wire, instance.to_h.except('test_invocation_id'))
  end
end
