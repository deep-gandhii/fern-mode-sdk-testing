import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  asyncConversationMetadataPlatformMetadataRequest,
  asyncConversationMetadataPlatformMetadataResponse,
} from '../../api/types/AsyncConversationMetadataPlatformMetadata';
import type { PlainPlatformMetadata as _PlainPlatformMetadata } from './PlainPlatformMetadata';
import type { ZendeskPlatformMetadata as _ZendeskPlatformMetadata } from './ZendeskPlatformMetadata';

export const AsyncConversationMetadataPlatformMetadata: core.serialization.Schema<
  AsyncConversationMetadataPlatformMetadata.Raw,
  ElevenLabs.AsyncConversationMetadataPlatformMetadata
> = asyncConversationMetadataPlatformMetadataResponse;

export declare namespace AsyncConversationMetadataPlatformMetadata {
  export type Raw =
    | AsyncConversationMetadataPlatformMetadata.PlainIntegration
    | AsyncConversationMetadataPlatformMetadata.ZendeskIntegration;

  export interface PlainIntegration extends _PlainPlatformMetadata.Raw {
    conversation_initiation_source: 'plain_integration';
  }
  export interface ZendeskIntegration extends _ZendeskPlatformMetadata.Raw {
    conversation_initiation_source: 'zendesk_integration';
  }
}
