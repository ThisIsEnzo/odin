/** Locale-aware text segmentation for motion reveals.
 *  Segments preserve source text exactly; no whitespace or punctuation is changed. */
export type MotionPart = { text: string; animate: boolean };

type SegmenterCtor = new (locale: string, options: { granularity: "word" }) => {
  segment: (input: string) => Iterable<{ segment: string; isWordLike?: boolean }>;
};

export function motionParts(text: string, locale: string): MotionPart[] {
  const language = locale.toLowerCase().split("-")[0] ?? locale.toLowerCase();
  if (language === "th" || language === "zh" || language === "ja") {
    return text ? [{ text, animate: true }] : [];
  }

  const Segmenter = (Intl as typeof Intl & { Segmenter?: SegmenterCtor }).Segmenter;
  if (typeof Segmenter === "function") {
    try {
      return Array.from(new Segmenter(locale, { granularity: "word" }).segment(text), (part) => ({
        text: part.segment,
        animate: Boolean(part.isWordLike),
      }));
    } catch {
      // Fall through to a whitespace-preserving implementation.
    }
  }

  return text.split(/(\s+)/).filter(Boolean).map((part) => ({
    text: part,
    animate: !/^\s+$/.test(part),
  }));
}
