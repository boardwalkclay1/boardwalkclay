import cv2
import numpy as np
import subprocess
import argparse
import json
import shutil
from pathlib import Path


# ==========================================
# BOARDWALK AUTO HIGHLIGHTS
# Created for Boardwalk Clay
# ==========================================

SAMPLE_INTERVAL = 0.5
ANALYSIS_WIDTH = 320

DEFAULT_CLIP_LENGTH = 15
DEFAULT_CLIP_COUNT = 5

OUTPUT_FOLDER = "skate-highlights"


# ==========================================
# ANALYZE VIDEO
# ==========================================

def analyze_video(video_path):

    print("\nBOARDWALK AUTO HIGHLIGHTS")
    print("=========================")
    print("Analyzing skating footage...\n")

    cap = cv2.VideoCapture(str(video_path))

    if not cap.isOpened():
        raise RuntimeError("Could not open video.")

    fps = cap.get(cv2.CAP_PROP_FPS)
    frames = cap.get(cv2.CAP_PROP_FRAME_COUNT)

    if fps <= 0 or frames <= 0:
        cap.release()
        raise RuntimeError("Could not read video duration.")

    duration = frames / fps

    print(f"Video duration: {duration:.1f} seconds")

    scores = []
    previous_frame = None

    timestamp = 0.0

    while timestamp < duration:

        cap.set(
            cv2.CAP_PROP_POS_MSEC,
            timestamp * 1000
        )

        success, frame = cap.read()

        if not success:
            timestamp += SAMPLE_INTERVAL
            continue

        height, width = frame.shape[:2]

        new_height = max(
            2,
            int(height * ANALYSIS_WIDTH / width)
        )

        frame = cv2.resize(
            frame,
            (ANALYSIS_WIDTH, new_height)
        )

        gray = cv2.cvtColor(
            frame,
            cv2.COLOR_BGR2GRAY
        )

        gray = cv2.GaussianBlur(
            gray,
            (5, 5),
            0
        )

        if previous_frame is not None:

            difference = cv2.absdiff(
                previous_frame,
                gray
            )

            movement = float(
                np.mean(difference)
            )

            scores.append({
                "time": timestamp,
                "score": movement
            })

        previous_frame = gray

        timestamp += SAMPLE_INTERVAL

    cap.release()

    if not scores:
        raise RuntimeError(
            "Not enough readable frames to analyze."
        )

    print("Movement analysis complete.")

    return scores, duration


# ==========================================
# FIND HIGHLIGHTS
# ==========================================

def find_highlights(
    scores,
    duration,
    clip_length,
    clip_count
):

    print("\nFinding potential highlights...")

    if duration <= 0:
        return []

    clip_length = min(
        clip_length,
        duration
    )

    candidates = []

    step = max(
        1.0,
        clip_length / 4
    )

    start = 0.0

    while start + clip_length <= duration + 0.001:

        end = start + clip_length

        window_scores = [
            item["score"]
            for item in scores
            if start <= item["time"] < end
        ]

        if window_scores:

            average_motion = float(
                np.mean(window_scores)
            )

            peak_motion = float(
                np.percentile(
                    window_scores,
                    90
                )
            )

            score = (
                average_motion * 0.7
                + peak_motion * 0.3
            )

            candidates.append({
                "start": round(start, 2),
                "end": round(end, 2),
                "score": round(score, 3)
            })

        start += step

    if not candidates:
        candidates.append({
            "start": 0.0,
            "end": round(duration, 2),
            "score": 0.0
        })

    candidates.sort(
        key=lambda item: item["score"],
        reverse=True
    )

    selected = []

    for candidate in candidates:

        overlaps = False

        for existing in selected:

            if (
                candidate["start"] < existing["end"]
                and candidate["end"] > existing["start"]
            ):
                overlaps = True
                break

        if not overlaps:

            selected.append(candidate)

        if len(selected) >= clip_count:
            break

    selected.sort(
        key=lambda item: item["start"]
    )

    print(f"Found {len(selected)} highlight candidates.")

    return selected


# ==========================================
# EXPORT HIGHLIGHT CLIPS
# ==========================================

def export_highlights(
    video_path,
    highlights,
    output_dir
):

    if not shutil.which("ffmpeg"):
        raise RuntimeError(
            "FFmpeg was not found in PATH."
        )

    output_dir.mkdir(
        parents=True,
        exist_ok=True
    )

    exported = []

    for index, highlight in enumerate(
        highlights,
        start=1
    ):

        start = highlight["start"]

        length = (
            highlight["end"]
            - highlight["start"]
        )

        output_file = (
            output_dir
            / f"skate-highlight-{index:02d}.mp4"
        )

        print(
            f"\nExporting highlight {index}..."
        )

        command = [
            "ffmpeg",
            "-y",

            "-ss",
            str(start),

            "-i",
            str(video_path),

            "-t",
            str(length),

            "-map",
            "0:v:0",

            "-map",
            "0:a?",

            "-c:v",
            "libx264",

            "-preset",
            "medium",

            "-crf",
            "23",

            "-pix_fmt",
            "yuv420p",

            "-c:a",
            "aac",

            "-b:a",
            "128k",

            "-movflags",
            "+faststart",

            str(output_file)
        ]

        subprocess.run(
            command,
            check=True
        )

        exported.append({
            "file": output_file.name,
            "start": start,
            "duration": round(length, 2),
            "motion_score": highlight["score"]
        })

    return exported


# ==========================================
# SAVE HIGHLIGHT REPORT
# ==========================================

def save_report(
    output_dir,
    video_path,
    exported
):

    report = {
        "project": "Boardwalk Auto Highlights",
        "source_video": video_path.name,
        "highlights": exported
    }

    report_path = (
        output_dir / "highlights.json"
    )

    with open(
        report_path,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            report,
            file,
            indent=4
        )

    print("\nHighlight report saved.")


# ==========================================
# MAIN
# ==========================================

def main():

    parser = argparse.ArgumentParser(
        description="Boardwalk Skate Highlight Generator"
    )

    parser.add_argument(
        "video",
        help="Path to your skating video"
    )

    parser.add_argument(
        "--clips",
        type=int,
        default=DEFAULT_CLIP_COUNT
    )

    parser.add_argument(
        "--length",
        type=float,
        default=DEFAULT_CLIP_LENGTH
    )

    args = parser.parse_args()

    if args.clips < 1:
        parser.error("--clips must be at least 1")

    if args.length <= 0:
        parser.error("--length must be greater than 0")

    video_path = Path(
        args.video
    ).expanduser().resolve()

    if not video_path.is_file():
        parser.error("Video file not found.")

    output_dir = (
        Path(OUTPUT_FOLDER)
        / video_path.stem
    )

    scores, duration = analyze_video(
        video_path
    )

    highlights = find_highlights(
        scores,
        duration,
        args.length,
        args.clips
    )

    exported = export_highlights(
        video_path,
        highlights,
        output_dir
    )

    save_report(
        output_dir,
        video_path,
        exported
    )

    print("\n================================")
    print("BOARDWALK HIGHLIGHTS COMPLETE")
    print("================================")

    print(f"\nClips created: {len(exported)}")
    print(f"Saved to: {output_dir.resolve()}")

    print("\nReview your clips before posting.")


if __name__ == "__main__":
    main()
