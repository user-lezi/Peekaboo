export class WebcamManager {
  private stream: MediaStream | null = null;
  private requestId = 0;
  private readonly videoEl: HTMLVideoElement;

  constructor(videoEl: HTMLVideoElement) {
    this.videoEl = videoEl;
  }

  async start(deviceId?: string): Promise<void> {
    this.stop();
    const requestId = ++this.requestId;
    let stream: MediaStream | null = null;

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          // without this the browser takes the camera's default, often 15 or 30
          frameRate: { ideal: 60 },
          ...(deviceId
            ? { deviceId: { exact: deviceId } }
            : { facingMode: "user" }),
        },
        audio: false,
      });
      if (requestId !== this.requestId) {
        this.stopTracks(stream);
        return;
      }

      this.stream = stream;
      this.videoEl.srcObject = stream;
      await this.videoEl.play();
      if (requestId !== this.requestId) this.stopStream(stream);
    } catch (err) {
      if (requestId !== this.requestId) {
        if (stream) this.stopTracks(stream);
        return;
      }
      this.stop();
      if (err instanceof DOMException) {
        if (
          err.name === "NotAllowedError" ||
          err.name === "PermissionDeniedError"
        ) {
          throw new Error("Camera permission denied");
        }
        if (
          err.name === "NotFoundError" ||
          err.name === "DevicesNotFoundError" ||
          err.name === "NotReadableError"
        ) {
          throw new Error("No camera found");
        }
      }
      throw err;
    }
  }

  stop(): void {
    this.requestId++;
    this.stopStream(this.stream);
  }

  private stopStream(stream: MediaStream | null): void {
    if (!stream) {
      this.videoEl.srcObject = null;
      return;
    }

    this.stopTracks(stream);
    if (this.stream === stream) this.stream = null;
    if (this.videoEl.srcObject === stream) this.videoEl.srcObject = null;
  }

  private stopTracks(stream: MediaStream): void {
    for (const track of stream.getTracks()) track.stop();
  }

  get isActive(): boolean {
    return this.stream !== null && this.stream.active;
  }

  /** what the camera actually delivers (size, frameRate), null when stopped */
  get settings(): MediaTrackSettings | null {
    return this.stream?.getVideoTracks()[0]?.getSettings() ?? null;
  }

  get videoElement(): HTMLVideoElement {
    return this.videoEl;
  }
}
