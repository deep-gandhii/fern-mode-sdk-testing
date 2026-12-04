import * as core from '../../core';
import {
  PlainPlatformMetadata as _PlainPlatformMetadata,
  plainPlatformMetadata,
} from './PlainPlatformMetadata';
import {
  ZendeskPlatformMetadata as _ZendeskPlatformMetadata,
  zendeskPlatformMetadata,
} from './ZendeskPlatformMetadata';

export type AsyncConversationMetadataPlatformMetadata =
  | AsyncConversationMetadataPlatformMetadata.PlainIntegration
  | AsyncConversationMetadataPlatformMetadata.ZendeskIntegration;

export namespace AsyncConversationMetadataPlatformMetadata {
  export interface PlainIntegration extends _PlainPlatformMetadata {
    conversationInitiationSource: 'plain_integration';
  }
  export interface ZendeskIntegration extends _ZendeskPlatformMetadata {
    conversationInitiationSource: 'zendesk_integration';
  }
}

export const asyncConversationMetadataPlatformMetadata: core.serialization.Schema<
  any,
  AsyncConversationMetadataPlatformMetadata
> = core.serialization.union(
  core.serialization.discriminant('conversationInitiationSource', 'conversation_initiation_source'),
  {
    plain_integration: core.serialization.lazyObject(
      () => plainPlatformMetadata as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    zendesk_integration: core.serialization.lazyObject(
      () => zendeskPlatformMetadata as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  },
);
export const asyncConversationMetadataPlatformMetadataResponse =
  asyncConversationMetadataPlatformMetadata;
export const asyncConversationMetadataPlatformMetadataRequest =
  asyncConversationMetadataPlatformMetadata;
