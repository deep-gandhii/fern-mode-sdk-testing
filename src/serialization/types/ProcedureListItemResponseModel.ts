import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureListItemResponseModelRequest,
  procedureListItemResponseModelResponse,
} from '../../api/types/ProcedureListItemResponseModel';
import type { ProcedureType } from './ProcedureType';

export const ProcedureListItemResponseModel: core.serialization.Schema<
  ProcedureListItemResponseModel.Raw,
  ElevenLabs.ProcedureListItemResponseModel
> = procedureListItemResponseModelResponse;

export declare namespace ProcedureListItemResponseModel {
  export interface Raw {
    procedure_id: string;
    version_id?: string | null;
    name?: string | null;
    type?: ProcedureType.Raw | null;
    trigger?: string | null;
    has_draft: boolean;
    referenced_tool_ids?: string[] | null;
    referenced_kb_ids?: string[] | null;
    referenced_procedure_ids?: string[] | null;
    referenced_dynamic_variables?: string[] | null;
    written_dynamic_variables?: string[] | null;
    folder_parent_id?: string | null;
  }
}
