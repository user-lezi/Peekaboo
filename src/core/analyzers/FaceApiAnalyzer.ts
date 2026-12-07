import * as faceapi from "face-api.js";
import type {
  FilterAnalysis,
  FilterAnalysisFace,
  FilterAnalyzer,
  FilterSource,
  UniformValue,
} from "@core/FilterRenderer";

const MAX_FACES = 4;
const DETECTION_INTERVAL_MS = 220;
const DETECTOR_OPTIONS = new faceapi.TinyFaceDetectorOptions({
  inputSize: 320,
  scoreThreshold: 0.4,
});

export class FaceApiAnalyzer implements FilterAnalyzer {
  protected readonly includeInsights: boolean = false;
  private static detectorPromise: Promise<void> | null = null;
  private static insightsPromise: Promise<void> | null = null;

  start(
    source: FilterSource,
    setUniform: (name: string, value: UniformValue) => void,
    onError: (error: unknown) => void,
    onUpdate?: (analysis: FilterAnalysis) => void,
  ): () => void {
    let active = true;
    let timer = 0;

    const detectFaces = async () => {
      if (!active) return;

      const width =
        source instanceof HTMLVideoElement
          ? source.videoWidth
          : source instanceof HTMLImageElement
            ? source.naturalWidth
            : source.width;
      const height =
        source instanceof HTMLVideoElement
          ? source.videoHeight
          : source instanceof HTMLImageElement
            ? source.naturalHeight
            : source.height;
      if (!width || !height) {
        scheduleNext();
        return;
      }

      const faces: FilterAnalysisFace[] = [];
      if (this.includeInsights) {
        const predictions = await faceapi
          .detectAllFaces(source, DETECTOR_OPTIONS)
          .withFaceExpressions()
          .withAgeAndGender();
        for (const prediction of predictions) {
          const expressions = Object.entries(prediction.expressions);
          const expression = expressions.sort((a, b) => b[1] - a[1])[0];
          faces.push({
            bounds: [
              prediction.detection.box.x / width,
              prediction.detection.box.y / height,
              (prediction.detection.box.x + prediction.detection.box.width) /
                width,
              (prediction.detection.box.y + prediction.detection.box.height) /
                height,
            ],
            confidence: prediction.detection.score,
            approximateAge: Math.round(prediction.age),
            ...(expression
              ? {
                  expressionGuess: {
                    label: expression[0],
                    confidence: expression[1],
                  },
                }
              : {}),
          });
        }
      } else {
        const detections = await faceapi.detectAllFaces(
          source,
          DETECTOR_OPTIONS,
        );
        for (const detection of detections) {
          faces.push({
            bounds: [
              detection.box.x / width,
              detection.box.y / height,
              (detection.box.x + detection.box.width) / width,
              (detection.box.y + detection.box.height) / height,
            ],
            confidence: detection.score,
          });
        }
      }
      if (!active) return;

      faces.sort((a, b) => b.confidence - a.confidence);
      const visibleFaces = faces.slice(0, MAX_FACES);
      setUniform("uFaceCount", visibleFaces.length);
      for (let index = 0; index < MAX_FACES; index++) {
        setUniform(
          `uFace${index}`,
          visibleFaces[index]?.bounds ?? [0, 0, 0, 0],
        );
      }
      onUpdate?.({ faces: visibleFaces });
      scheduleNext();
    };

    const scheduleNext = () => {
      if (active && source instanceof HTMLVideoElement) {
        timer = window.setTimeout(
          () => void runDetection(),
          DETECTION_INTERVAL_MS,
        );
      }
    };

    const runDetection = async () => {
      try {
        await detectFaces();
      } catch (error) {
        if (active) onError(error);
      }
    };

    void this.loadModels()
      .then(() => {
        if (active) void runDetection();
      })
      .catch((error: unknown) => {
        if (active) onError(error);
      });

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }

  private loadModels(): Promise<void> {
    const modelUrl = new URL("./models/", window.location.href).toString();
    if (!FaceApiAnalyzer.detectorPromise) {
      FaceApiAnalyzer.detectorPromise = faceapi.nets.tinyFaceDetector
        .loadFromUri(modelUrl)
        .catch((error: unknown) => {
          FaceApiAnalyzer.detectorPromise = null;
          throw error;
        });
    }

    if (!this.includeInsights) return FaceApiAnalyzer.detectorPromise;

    if (!FaceApiAnalyzer.insightsPromise) {
      FaceApiAnalyzer.insightsPromise = Promise.all([
        faceapi.nets.ageGenderNet.loadFromUri(modelUrl),
        faceapi.nets.faceExpressionNet.loadFromUri(modelUrl),
      ])
        .then(() => undefined)
        .catch((error: unknown) => {
          FaceApiAnalyzer.insightsPromise = null;
          throw error;
        });
    }
    return Promise.all([
      FaceApiAnalyzer.detectorPromise,
      FaceApiAnalyzer.insightsPromise,
    ]).then(() => undefined);
  }
}

export class FaceInsightsAnalyzer extends FaceApiAnalyzer {
  protected override readonly includeInsights: boolean = true;
}

export const FACE_UNIFORMS = {
  uFaceCount: "int",
  uFace0: "vec4",
  uFace1: "vec4",
  uFace2: "vec4",
  uFace3: "vec4",
} as const;

export const FACE_VALUES = {
  uFaceCount: 0,
  uFace0: [0, 0, 0, 0],
  uFace1: [0, 0, 0, 0],
  uFace2: [0, 0, 0, 0],
  uFace3: [0, 0, 0, 0],
};

export const FACE_SELECT_GLSL = `
    vec4 faceBounds = uFace0;
    bool insideFace = false;
    if (uFaceCount > 0 && all(greaterThanEqual(vUv, uFace0.xy)) && all(lessThanEqual(vUv, uFace0.zw))) {
      faceBounds = uFace0;
      insideFace = true;
    }
    if (uFaceCount > 1 && all(greaterThanEqual(vUv, uFace1.xy)) && all(lessThanEqual(vUv, uFace1.zw))) {
      faceBounds = uFace1;
      insideFace = true;
    }
    if (uFaceCount > 2 && all(greaterThanEqual(vUv, uFace2.xy)) && all(lessThanEqual(vUv, uFace2.zw))) {
      faceBounds = uFace2;
      insideFace = true;
    }
    if (uFaceCount > 3 && all(greaterThanEqual(vUv, uFace3.xy)) && all(lessThanEqual(vUv, uFace3.zw))) {
      faceBounds = uFace3;
      insideFace = true;
    }
`;
