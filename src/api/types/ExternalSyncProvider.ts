import * as core from '../../core';

export const ExternalSyncProvider = {
  GoogleDrive: 'google_drive',
} as const;

export type ExternalSyncProvider = (typeof ExternalSyncProvider)[keyof typeof ExternalSyncProvider];

export const externalSyncProvider: core.serialization.Schema<any, ExternalSyncProvider> =
  core.serialization.stringLiteral('google_drive');
