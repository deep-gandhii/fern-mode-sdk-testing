import * as core from '../../core';
import { KnowledgeBaseToolStatus, knowledgeBaseToolStatus } from './KnowledgeBaseToolStatus';

export interface KnowledgeBaseToolResultModel {
  status?: KnowledgeBaseToolStatus;
  chunkCount?: number;
  message?: string;
}
/**
 * zurg schema for the KnowledgeBaseToolResultModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseToolResultModel: core.serialization.Schema<
  any,
  KnowledgeBaseToolResultModel
> = core.serialization.object({
  status: core.serialization.lazy(() => knowledgeBaseToolStatus).optional(),
  chunkCount: core.serialization.property('chunk_count', core.serialization.number().optional()),
  message: core.serialization.string().optional(),
});
export const knowledgeBaseToolResultModelResponse = knowledgeBaseToolResultModel;
export const knowledgeBaseToolResultModelRequest = knowledgeBaseToolResultModel;
