import * as core from '../../core';
import {
  WorkflowEndNodeModelOutputType,
  workflowEndNodeModelOutputType,
} from './WorkflowEndNodeModelOutputType';
import { PositionOutput, positionOutput } from './PositionOutput';
import { WorkflowEndNodeOutcome, workflowEndNodeOutcome } from './WorkflowEndNodeOutcome';

export interface WorkflowEndNodeModelOutput {
  type: 'end';
  position: PositionOutput;
  /** The ids of outgoing edges in the order they should be evaluated. */
  edgeOrder: string[];
  /** Whether reaching an End node completes successfully or fails. */
  outcome: WorkflowEndNodeOutcome;
}
/**
 * zurg schema for the WorkflowEndNodeModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workflowEndNodeModelOutput: core.serialization.Schema<
  any,
  WorkflowEndNodeModelOutput
> = core.serialization.object({
  position: core.serialization.lazy(() => positionOutput),
  edgeOrder: core.serialization.property(
    'edge_order',
    core.serialization.list(core.serialization.string()),
  ),
  outcome: core.serialization.lazy(() => workflowEndNodeOutcome),
}) as unknown as core.serialization.Schema<any, WorkflowEndNodeModelOutput>;
export const workflowEndNodeModelOutputResponse = workflowEndNodeModelOutput;
export const workflowEndNodeModelOutputRequest = workflowEndNodeModelOutput;
