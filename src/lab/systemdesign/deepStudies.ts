import { OTHER_STUDIES } from "./otherStudies";

export type Model = { name: string; fields: string[] };
export type Relation = [string, string, string];
export type Calculation = { label: string; formula: string; value: number; unit: string };
export type Pattern = { name: string; use: string; tradeoff: string };
export type DeepStudy = {
  models: Model[];
  relations: Relation[];
  calculations: Calculation[];
  assumptions: string;
  patterns: Pattern[];
  workflows: { name: string; steps: string[]; detail: string }[];
  requirements?: { functional: string[]; quality: string[] };
  interfaces?: { operation: string; behavior: string }[];
};

const model = (name: string, fields: string): Model => ({ name, fields: fields.split("|") });
const relations = (...items: string[]): Relation[] => items.map(item => {
  const [from, cardinality, to] = item.split(" ");
  return [from, cardinality, to];
});
const calc = (label: string, formula: string, value: number, unit: string): Calculation => ({ label, formula, value, unit });
const pattern = (name: string, use: string, tradeoff: string): Pattern => ({ name, use, tradeoff });
const flow = (name: string, steps: string, detail: string) => ({ name, steps: steps.split("|"), detail });

// These are proposed domain models, not reverse-engineered product schemas.
export const DEEP_STUDIES: Record<string, DeepStudy> = {
  ...OTHER_STUDIES,
  youtube: {
    requirements: {
      functional: [
        "Create channels and publish long-form videos or short-form content.",
        "Resume interrupted uploads and expose processing progress to creators.",
        "Generate multiple resolutions, thumbnails and captions.",
        "Play adaptive streams, browse Shorts and search the catalog.",
        "Support subscriptions, playlists, comments and reactions.",
      ],
      quality: [
        "Target a playback startup time below 2 seconds on a healthy connection.",
        "Keep catalog reads available during encoding backlogs.",
        "Persist completed uploads and retry failed processing jobs.",
        "Scale CDN delivery separately from metadata and encoding.",
        "Allow brief delays for search, recommendations and view counts.",
      ],
    },
    interfaces: [
      { operation: "POST /uploads", behavior: "Create a session and return its identifier. Track received parts so an interrupted transfer can resume." },
      { operation: "POST /uploads/{id}/complete", behavior: "Finalize the original object and enqueue processing. Repeated completion requests should return the existing job." },
      { operation: "GET /videos/{id}", behavior: "Return catalog metadata and processing state. Include the playback manifest when ready." },
      { operation: "GET /shorts?cursor=…", behavior: "Return a paginated ranked list of short-form videos. Keep the cursor stable across subsequent requests." },
      { operation: "POST /videos/{id}/comments", behavior: "Persist a comment with its optional parent and return the new comment identifier." },
    ],
    assumptions: "Example baseline: 500,000 uploads/day, 10 minutes each at 8 Mb/s. 20 million play starts/day, 10 minutes watched at 2.5 Mb/s. Output ladder 0.4 + 1 + 2.5 + 5 = 8.9 Mb/s. Decimal units, 30-day hot retention, two stored copies and a 3× viewing peak. These are planning inputs, not YouTube telemetry.",
    models: [
      model("Account", "id: UUID|displayName: String|createdAt: Timestamp"),
      model("Channel", "id: UUID|ownerId: UUID|handle: String|createdAt: Timestamp"),
      model("Video", "id: UUID|channelId: UUID|title: String|description: Text|durationSec: Integer|status: VideoStatus|publishedAt: Timestamp"),
      model("Short", "videoId: UUID|aspectRatio: String|discoveryStatus: Status"),
      model("UploadSession", "id: UUID|videoId: UUID|objectKey: String|receivedBytes: Long|state: UploadStatus"),
      model("UploadPart", "sessionId: UUID|partNumber: Integer|sizeBytes: Long|state: Status"),
      model("EncodingJob", "id: UUID|videoId: UUID|state: JobStatus|attempt: Integer|createdAt: Timestamp"),
      model("Rendition", "id: UUID|videoId: UUID|height: Integer|bitrate: Long|manifestKey: String"),
      model("MediaSegment", "renditionId: UUID|sequence: Integer|objectKey: String|durationMs: Integer"),
      model("Thumbnail", "id: UUID|videoId: UUID|objectKey: String|selected: Boolean"),
      model("Comment", "id: UUID|videoId: UUID|authorId: UUID|parentId: UUID?|text: Text"),
      model("Subscription", "subscriberId: UUID|channelId: UUID|createdAt: Timestamp"),
      model("Playlist", "id: UUID|channelId: UUID|title: String"),
      model("PlaylistItem", "playlistId: UUID|videoId: UUID|position: Integer"),
      model("WatchEvent", "id: UUID|videoId: UUID|viewerId: UUID|watchedSec: Integer|occurredAt: Timestamp"),
      model("CaptionTrack", "id: UUID|videoId: UUID|language: String|objectKey: String"),
      model("Reaction", "accountId: UUID|videoId: UUID|kind: ReactionType"),
      model("SearchDocument", "videoId: UUID|title: String|language: String|indexedAt: Timestamp"),
      model("FeedCandidate", "viewerId: UUID|videoId: UUID|score: Decimal|generatedAt: Timestamp"),
    ],
    relations: relations("Account 1→* Channel", "Channel 1→* Video", "Video 1→0..1 Short", "Video 1→* UploadSession", "UploadSession 1→* UploadPart", "Video 1→* EncodingJob", "Video 1→* Rendition", "Rendition 1→* MediaSegment", "Video 1→* Thumbnail", "Video 1→* Comment", "Channel 1→* Subscription", "Channel 1→* Playlist", "Playlist 1→* PlaylistItem", "Video 1→* PlaylistItem", "Video 1→* WatchEvent", "Video 1→* CaptionTrack", "Video 1→* Reaction", "Video 1→0..1 SearchDocument", "Video 1→* FeedCandidate"),
    calculations: [
      calc("Upload rate", "500,000 ÷ 86,400", 500000 / 86400, "uploads/s"),
      calc("Original video per day", "500,000 × 600 s × 8 Mb/s ÷ 8", 500000 * 600 * 8e6 / 8 / 1e12, "TB/day"),
      calc("Encoded video per day", "500,000 × 600 s × 8.9 Mb/s ÷ 8", 500000 * 600 * 8.9e6 / 8 / 1e12, "TB/day"),
      calc("Hot storage with copies", "(300 + 667.5) TB × 30 days × 2", (300 + 667.5) * 30 * 2 / 1000, "PB"),
      calc("Play starts", "20,000,000 ÷ 86,400", 20e6 / 86400, "starts/s"),
      calc("Peak concurrent viewers", "20,000,000 × 600 ÷ 86,400 × 3", 20e6 * 600 / 86400 * 3, "viewers"),
      calc("Daily delivery", "20,000,000 × 600 s × 2.5 Mb/s ÷ 8", 20e6 * 600 * 2.5e6 / 8 / 1e15, "PB/day"),
      calc("Peak delivery bandwidth", "20,000,000 × 600 ÷ 86,400 × 3 × 2.5 Mb/s", 20e6 * 600 / 86400 * 3 * 2.5e6 / 1e9, "Gb/s"),
      calc("Encoding worker equivalents", "500,000 × 600 s × 4 outputs ÷ 3,600 ÷ 2× realtime ÷ 24", 500000 * 600 * 4 / 3600 / 2 / 24, "workers"),
    ],
    patterns: [
      pattern("Strategy", "Select an encoding ladder for source resolution and device capabilities.", "Each ladder needs quality and cost testing."),
      pattern("Factory Method", "Create codec-specific encoding jobs behind a common job interface.", "Adds types and configuration to maintain."),
      pattern("Observer / event-driven messaging", "Publish processing completion to thumbnail and indexing consumers.", "Consumers must tolerate duplicate events."),
    ],
    workflows: [
      flow("Upload and processing", "Creator|Upload session|Object storage|Job queue|Encoding workers|Media store|Video catalog", "Persist upload progress, enqueue after completion, encode independently, then publish playable manifests when required outputs are ready."),
      flow("Playback", "Viewer|Playback API|Video catalog|Manifest|CDN edge|Media segments", "The player reads a manifest, chooses a bitrate and requests segments. A cache miss retrieves the segment from origin."),
      flow("Shorts discovery", "Viewer|Shorts feed|Ranking service|Video catalog|CDN edge", "Filter candidates to eligible short-form videos and return a small ranked page. Prefetch the next item as bandwidth allows."),
      flow("Search and engagement", "Viewer|Search API|Search index|Video catalog", "Update search documents asynchronously after publication. Store comments and reactions separately from video metadata and aggregate counts in batches."),
    ],
  },
};
