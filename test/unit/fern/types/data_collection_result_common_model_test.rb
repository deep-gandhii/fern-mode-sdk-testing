# frozen_string_literal: true

require 'fern'
require 'minitest/autorun'

# Round-trip test generated for FSDK-1716. Proves the model's deserialize/serialize pair is
# actually wire-shaped -- not just that it runs -- by asserting the exact wire hash it started
# from comes back out unchanged.
class DataCollectionResultCommonModelTest < Minitest::Test
  def test_round_trip
    wire = { 'data_collection_id' => 'test-value', 'name' => 'test-value', 'value' => {}, 'json_schema' => { 'type' => 'boolean', 'description' => 'test-value', 'enum' => ['test-value'], 'is_system_provided' => true, 'dynamic_variable' => 'test-value', 'allowed_values' => { 'dynamic_variable' => 'test-value' }, 'allowed_values_dynamic_variable' => 'test-value', 'constant_value' => 'test-value', 'is_omitted' => true }, 'rationale' => 'test-value' }

    instance = ::Fern::Types::DataCollectionResultCommonModel.new(wire)

    assert_equal(wire, instance.to_h)
  end
end
