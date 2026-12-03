# Firestore Security Rules Specification (Phase 0)

## Data Invariants
1. Every document in `collections`, `collections/{collectionId}/chunks`, `analyses`, and `playbooks` must belong to a verified authenticated user (`ownerId == request.auth.uid`) with `request.auth.token.email_verified == true`.
2. Every `CollectionChunk` in `/collections/{collectionId}/chunks/{chunkId}` must belong to an existing parent `/collections/{collectionId}` owned by `request.auth.uid`, validated via `get()`, and `chunk.collectionId == collectionId` and `chunk.ownerId == request.auth.uid`.
3. Every `UserPrivateProfile` at `/users/{userId}/private/profile` is readable and writable strictly by `userId == request.auth.uid` (PII isolation).
4. All document IDs (`userId`, `collectionId`, `chunkId`, `analysisId`, `playbookId`) must match `^[a-zA-Z0-9_\\-]+$` and have length <= 128.
5. `createdAt` is immutable on update and validated against `request.time` on create; `updatedAt` is validated against `request.time` on both create and update.
6. All `allow list` queries strictly enforce `resource.data.ownerId == request.auth.uid` without calling `get()` or `exists()`.

## Dirty Dozen Adversarial Payloads
1. Unauthenticated write to `/collections/col_1` -> `PERMISSION_DENIED`
2. Unverified email write (`email_verified: false`) to `/collections/col_1` -> `PERMISSION_DENIED`
3. Identity spoofing on create (`ownerId: "victim_uid"`) -> `PERMISSION_DENIED`
4. Shadow/ghost field injection (`isAdmin: true`) on `/collections/col_1` -> `PERMISSION_DENIED`
5. Oversized ID injection (`collectionId` > 128 chars or with `/..`) -> `PERMISSION_DENIED`
6. Cross-user `list` query on `/analyses` without owner filter -> `PERMISSION_DENIED`
7. Orphaned chunk write under another user's `/collections/{collectionId}/chunks/chunk_0` -> `PERMISSION_DENIED`
8. Oversized array poisoning (`videos.size() > 200` in chunk) -> `PERMISSION_DENIED`
9. Client-forged `createdAt` or `updatedAt` timestamp (`!= request.time`) -> `PERMISSION_DENIED`
10. Immutable `ownerId` or `createdAt` mutation on update -> `PERMISSION_DENIED`
11. Unauthorized field update via unwhitelisted key on `/analyses/{analysisId}` -> `PERMISSION_DENIED`
12. Cross-user PII read on `/users/{otherUserId}/private/profile` -> `PERMISSION_DENIED`
