import { approvedClaimFactchecks } from "@/data/approved-claim-factchecks";
import { candidateSeed } from "@/data/candidate-data";
import { starterArticles } from "@/data/articles";
import { starterFactchecks } from "@/data/factchecks";
import { db } from "@/lib/firebase-admin";
import { resolveClaimSubject } from "@/lib/claim-utils";

type DataRecord = Record<string, any> & { id: string };

function timestampValue(value: any): number {
  if (!value) return 0;
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (typeof value?.toDate === "function") {
    const parsed = value.toDate()?.getTime?.();
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function normalizeFactcheck(record: DataRecord): DataRecord {
  const resolved = resolveClaimSubject(String(record.subject || ""));
  return {
    ...record,
    subjectKey: record.subjectKey || resolved.subjectKey,
    subjectType: record.subjectType || resolved.subjectType,
    impact: record.impact || "unclear",
  };
}

/**
 * Public content reads are intentionally read-only. Code-backed seed records
 * provide the fallback and are overlaid only when their editorial update is
 * newer than the saved public record. An explicit Firestore unpublish always
 * wins. New draft seeds (published:false) remain hidden until editorial approval.
 */
export async function getPublishedRecords(name: "articles" | "factchecks"): Promise<DataRecord[]> {
  const staticRecords: DataRecord[] =
    name === "articles"
      ? (starterArticles as DataRecord[])
      : ([...starterFactchecks, ...approvedClaimFactchecks] as DataRecord[]);

  try {
    const snapshot = await db.collection(name).get();
    const savedRecords = snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as DataRecord) }));
    const savedById = new Map(savedRecords.map((record) => [String(record.id), record]));

    const mergedSeeds = staticRecords.map((seed) => {
      const saved = savedById.get(String(seed.id));
      if (!saved) {
        return seed.published === false ? null : { ...seed, published: true };
      }

      savedById.delete(String(seed.id));
      if (saved.published === false) return null;

      const seedUpdated = timestampValue(seed.updatedAt || seed.publishedAt);
      const savedUpdated = timestampValue(saved.updatedAt || saved.createdAt);
      const merged =
        seedUpdated > savedUpdated
          ? {
              ...saved,
              ...seed,
              id: saved.id,
              published: saved.published !== false,
              status: saved.status,
            }
          : saved;

      return name === "factchecks" ? normalizeFactcheck(merged) : merged;
    });

    const additionalSaved = [...savedById.values()]
      .filter((record) => record.published === true)
      .map((record) => (name === "factchecks" ? normalizeFactcheck(record) : record));

    return [...mergedSeeds.filter((record): record is DataRecord => Boolean(record)), ...additionalSaved].sort(
      (a, b) => timestampValue(b.publishedAt || b.createdAt) - timestampValue(a.publishedAt || a.createdAt),
    );
  } catch {
    return staticRecords
      .filter((record) => record.published !== false)
      .map((record) => (name === "factchecks" ? normalizeFactcheck({ ...record, published: true }) : { ...record, published: true }))
      .sort((a, b) => timestampValue(b.publishedAt || b.createdAt) - timestampValue(a.publishedAt || a.createdAt));
  }
}

/**
 * Candidate reads also avoid write-on-read seeding. Existing published records
 * override code seeds; explicit unpublished records are not exposed.
 */
export async function getCandidates(): Promise<DataRecord[]> {
  try {
    const snapshot = await db.collection("candidates").get();
    const savedRecords = snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as DataRecord) }));
    const savedById = new Map(savedRecords.map((record) => [String(record.id), record]));

    const mergedSeeds = (candidateSeed as DataRecord[]).map((seed) => {
      const saved = savedById.get(String(seed.id));
      if (!saved) return seed.published === false ? null : seed;
      savedById.delete(String(seed.id));
      if (saved.published === false) return null;
      return { ...seed, ...saved, id: seed.id };
    });

    const additionalSaved = [...savedById.values()].filter((record) => record.published !== false);
    return [...mergedSeeds.filter((record): record is DataRecord => Boolean(record)), ...additionalSaved];
  } catch {
    return (candidateSeed as DataRecord[]).filter((record) => record.published !== false);
  }
}
