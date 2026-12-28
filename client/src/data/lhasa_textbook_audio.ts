/**
 * Official Companion Audio Directory for Spoken Lhasa Tibetan:
 * 1. Nicolas Tournadre & Sangda Dorje — Manual of Standard Tibetan (MST, Shambhala Publications):
 *    10 Introduction phonology tracks + 78 official studio dialogue tracks across Lessons 1–41 (Normal & Slow speed),
 *    officially hosted on Shambhala Publications SoundCloud.
 * 2. Jonathan Samuels — Colloquial Tibetan (Routledge, 2014):
 *    Complete CD1 & CD2 dialogue track directory (Units 1–15), with automatic local MP3 playback via /api/lhasa-audio/samuels/.
 */

export interface MstAudioTrack {
  id: string;
  label: string;
  labelZh: string;
  isSlow: boolean;
  url: string;
}

export interface MstLessonAudio {
  lesson: number;
  readerPage: number;
  tracks: MstAudioTrack[];
  mandalaUrl?: string | null;
}

export interface SamuelsTrackRef {
  id: string;
  title: string;
  cd: number;
  track: number;
}

export const SHAMBHALA_DISC1_PLAYLIST = "https://soundcloud.com/shambhala-publications/sets/manual-of-standard-tibetan-disc-1";
export const SHAMBHALA_DISC2_PLAYLIST = "https://soundcloud.com/shambhala-publications/sets/manual-of-standard-tibetan-disc-2";
export const ROUTLEDGE_SAMUELS_AUDIO_URL = "https://routledgetextbooks.com/textbooks/colloquial/language/tibetan.php";

export const MST_INTRO_TRACKS: Array<{ id: string; labelZh: string; url: string }> = [
  {
    "id": "mst-intro-01",
    "labelZh": "導論錄音 1-01（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-01-introduction"
  },
  {
    "id": "mst-intro-02",
    "labelZh": "導論錄音 1-02（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-02-introduction"
  },
  {
    "id": "mst-intro-03",
    "labelZh": "導論錄音 1-03（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-03-introduction"
  },
  {
    "id": "mst-intro-04",
    "labelZh": "導論錄音 1-04（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-04-introduction"
  },
  {
    "id": "mst-intro-05",
    "labelZh": "導論錄音 1-05（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-05-introduction"
  },
  {
    "id": "mst-intro-06",
    "labelZh": "導論錄音 1-06（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-06-introduction"
  },
  {
    "id": "mst-intro-07",
    "labelZh": "導論錄音 1-07（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-07-introduction"
  },
  {
    "id": "mst-intro-08",
    "labelZh": "導論錄音 1-08（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-08-introduction"
  },
  {
    "id": "mst-intro-09",
    "labelZh": "導論錄音 1-09（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-09-introduction"
  },
  {
    "id": "mst-intro-10",
    "labelZh": "導論錄音 1-10（拉薩音聲母・韻母與聲調示範）",
    "url": "https://soundcloud.com/shambhala-publications/1-10-introduction"
  }
];

export const MST_LESSON_AUDIO: MstLessonAudio[] = [
  {
    "lesson": 1,
    "readerPage": 76,
    "tracks": [
      {
        "id": "mst-l01-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-11-lesson-1"
      },
      {
        "id": "mst-l01-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-12-lesson-1"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/28/nojs"
  },
  {
    "lesson": 2,
    "readerPage": 82,
    "tracks": [
      {
        "id": "mst-l02-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-13-lesson-2"
      },
      {
        "id": "mst-l02-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-14-lesson-2"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/4044/nojs"
  },
  {
    "lesson": 3,
    "readerPage": 88,
    "tracks": [
      {
        "id": "mst-l03-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-15-lesson-3"
      },
      {
        "id": "mst-l03-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-16-lesson-3"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/320/nojs"
  },
  {
    "lesson": 4,
    "readerPage": 96,
    "tracks": [
      {
        "id": "mst-l04-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-17-lesson-4"
      },
      {
        "id": "mst-l04-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-18-lesson-4"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/321/nojs"
  },
  {
    "lesson": 5,
    "readerPage": 104,
    "tracks": [
      {
        "id": "mst-l05-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-19-lesson-5"
      },
      {
        "id": "mst-l05-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-20-lesson-5"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/318/nojs"
  },
  {
    "lesson": 6,
    "readerPage": 114,
    "tracks": [
      {
        "id": "mst-l06-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-21-lesson-6"
      },
      {
        "id": "mst-l06-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-22-lesson-6"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/319/nojs"
  },
  {
    "lesson": 7,
    "readerPage": 124,
    "tracks": [
      {
        "id": "mst-l07-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-23-lesson-7"
      },
      {
        "id": "mst-l07-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-24-lesson-7"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/315/nojs"
  },
  {
    "lesson": 8,
    "readerPage": 136,
    "tracks": [
      {
        "id": "mst-l08-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-25-lesson-8"
      },
      {
        "id": "mst-l08-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-26-lesson-8"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 9,
    "readerPage": 148,
    "tracks": [
      {
        "id": "mst-l09-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-27-lesson-9"
      },
      {
        "id": "mst-l09-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-28-lesson-9"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/314/nojs"
  },
  {
    "lesson": 10,
    "readerPage": 158,
    "tracks": [
      {
        "id": "mst-l10-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-29-lesson-10"
      },
      {
        "id": "mst-l10-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-30-lesson-10"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/317/nojs"
  },
  {
    "lesson": 11,
    "readerPage": 172,
    "tracks": [
      {
        "id": "mst-l11-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-31-lesson-11"
      },
      {
        "id": "mst-l11-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-32-lesson-11"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/801/nojs"
  },
  {
    "lesson": 12,
    "readerPage": 182,
    "tracks": [
      {
        "id": "mst-l12-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-33-lesson-12"
      },
      {
        "id": "mst-l12-t2",
        "label": "Slow audio 1",
        "labelZh": "慢速跟讀 1",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-34-lesson-12"
      },
      {
        "id": "mst-l12-t3",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-35-lesson-12"
      },
      {
        "id": "mst-l12-t4",
        "label": "Slow audio 2",
        "labelZh": "慢速跟讀 2",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-36-lesson-12"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/4045/nojs"
  },
  {
    "lesson": 13,
    "readerPage": 190,
    "tracks": [
      {
        "id": "mst-l13-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-37-lesson-13"
      },
      {
        "id": "mst-l13-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-38-lesson-13"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/819/nojs"
  },
  {
    "lesson": 14,
    "readerPage": 200,
    "tracks": [
      {
        "id": "mst-l14-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-39-lesson-14"
      },
      {
        "id": "mst-l14-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-40-lesson-14"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/802/nojs"
  },
  {
    "lesson": 15,
    "readerPage": 210,
    "tracks": [
      {
        "id": "mst-l15-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-41-lesson-15"
      },
      {
        "id": "mst-l15-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-42-lesson-15"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/313/nojs"
  },
  {
    "lesson": 16,
    "readerPage": 218,
    "tracks": [
      {
        "id": "mst-l16-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-43-lesson-16"
      },
      {
        "id": "mst-l16-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-44-lesson-16"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/800/nojs"
  },
  {
    "lesson": 17,
    "readerPage": 224,
    "tracks": [
      {
        "id": "mst-l17-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-45-lesson-17"
      },
      {
        "id": "mst-l17-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-46-lesson-17"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/797/nojs"
  },
  {
    "lesson": 18,
    "readerPage": 232,
    "tracks": [
      {
        "id": "mst-l18-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-47-lesson-18"
      },
      {
        "id": "mst-l18-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-48-lesson-18"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/798/nojs"
  },
  {
    "lesson": 19,
    "readerPage": 240,
    "tracks": [
      {
        "id": "mst-l19-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-49-lesson-19"
      },
      {
        "id": "mst-l19-t2",
        "label": "Slow audio",
        "labelZh": "慢速跟讀",
        "isSlow": true,
        "url": "https://soundcloud.com/shambhala-publications/1-50-lesson-19"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/799/nojs"
  },
  {
    "lesson": 20,
    "readerPage": 246,
    "tracks": [
      {
        "id": "mst-l20-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-51-lesson-20"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/325/nojs"
  },
  {
    "lesson": 21,
    "readerPage": 252,
    "tracks": [
      {
        "id": "mst-l21-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-52-lesson-21"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 22,
    "readerPage": 258,
    "tracks": [
      {
        "id": "mst-l22-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-53-lesson-22"
      },
      {
        "id": "mst-l22-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-54-lesson-22"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 23,
    "readerPage": 266,
    "tracks": [
      {
        "id": "mst-l23-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-55-lesson-23"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 24,
    "readerPage": 272,
    "tracks": [
      {
        "id": "mst-l24-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-56-lesson-24"
      },
      {
        "id": "mst-l24-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-57-lesson-24"
      },
      {
        "id": "mst-l24-t3",
        "label": "Audio 3",
        "labelZh": "常速原音 3",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-58-lesson-24"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 25,
    "readerPage": 278,
    "tracks": [
      {
        "id": "mst-l25-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-59-lesson-25"
      },
      {
        "id": "mst-l25-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-60-lesson-25"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 26,
    "readerPage": 284,
    "tracks": [
      {
        "id": "mst-l26-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-61-lesson-26"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/323/nojs"
  },
  {
    "lesson": 27,
    "readerPage": 294,
    "tracks": [
      {
        "id": "mst-l27-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-62-lesson-27"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 28,
    "readerPage": 302,
    "tracks": [
      {
        "id": "mst-l28-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-63-lesson-28"
      },
      {
        "id": "mst-l28-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-64-lesson-28"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 29,
    "readerPage": 310,
    "tracks": [
      {
        "id": "mst-l29-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-65-lesson-29"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 30,
    "readerPage": 314,
    "tracks": [
      {
        "id": "mst-l30-t1",
        "label": "Song audio",
        "labelZh": "藏族歌謠原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-66-lesson-30"
      },
      {
        "id": "mst-l30-t2",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-67-lesson-30"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 31,
    "readerPage": 320,
    "tracks": [
      {
        "id": "mst-l31-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-68-lesson-31"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 32,
    "readerPage": 328,
    "tracks": [
      {
        "id": "mst-l32-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-69-lesson-32"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/316/nojs"
  },
  {
    "lesson": 33,
    "readerPage": 334,
    "tracks": [
      {
        "id": "mst-l33-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-70-lesson-33"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 34,
    "readerPage": 342,
    "tracks": [
      {
        "id": "mst-l34-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/1-71-lesson-34"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 35,
    "readerPage": 348,
    "tracks": [
      {
        "id": "mst-l35-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-01-lesson-35"
      },
      {
        "id": "mst-l35-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-02-lesson-35"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 36,
    "readerPage": 356,
    "tracks": [
      {
        "id": "mst-l36-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-03-lesson-36"
      },
      {
        "id": "mst-l36-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-04-lesson-36"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/322/nojs"
  },
  {
    "lesson": 37,
    "readerPage": 362,
    "tracks": [
      {
        "id": "mst-l37-t1",
        "label": "Audio",
        "labelZh": "常速原音",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-05-lesson-37"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 38,
    "readerPage": 368,
    "tracks": [
      {
        "id": "mst-l38-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-06-lesson-38"
      },
      {
        "id": "mst-l38-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-07-lesson-38"
      }
    ],
    "mandalaUrl": "https://mandala.library.virginia.edu/subjects/6265/audio-video-node/324/nojs"
  },
  {
    "lesson": 39,
    "readerPage": 372,
    "tracks": [
      {
        "id": "mst-l39-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-08-lesson-39"
      },
      {
        "id": "mst-l39-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-09-lesson-39"
      },
      {
        "id": "mst-l39-t3",
        "label": "Audio 3",
        "labelZh": "常速原音 3",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-10-lesson-39"
      },
      {
        "id": "mst-l39-t4",
        "label": "Audio 4",
        "labelZh": "常速原音 4",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-11-lesson-39"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 40,
    "readerPage": 378,
    "tracks": [
      {
        "id": "mst-l40-t1",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-12-lesson-40"
      },
      {
        "id": "mst-l40-t2",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-13-lesson-40"
      },
      {
        "id": "mst-l40-t3",
        "label": "Audio 3",
        "labelZh": "常速原音 3",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-14-lesson-40"
      }
    ],
    "mandalaUrl": null
  },
  {
    "lesson": 41,
    "readerPage": 369,
    "tracks": [
      {
        "id": "mst-l41-t1",
        "label": "Music audio",
        "labelZh": "藏族音樂伴讀",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-15-lesson-41"
      },
      {
        "id": "mst-l41-t2",
        "label": "Audio 1",
        "labelZh": "常速原音 1",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-16-lesson-41"
      },
      {
        "id": "mst-l41-t3",
        "label": "Audio 2",
        "labelZh": "常速原音 2",
        "isSlow": false,
        "url": "https://soundcloud.com/shambhala-publications/2-17-lesson-41"
      }
    ],
    "mandalaUrl": null
  }
];

export const UNIT_TO_MST_LESSONS: Record<string, number[]> = {
  "bo-lh-u01": [],
  "bo-lh-u02": [
    1,
    2
  ],
  "bo-lh-u03": [
    3,
    4,
    7
  ],
  "bo-lh-u04": [
    5,
    6
  ],
  "bo-lh-u05": [
    10,
    11,
    19
  ],
  "bo-lh-u06": [
    9,
    12
  ],
  "bo-lh-u07": [
    8,
    13,
    14
  ],
  "bo-lh-u08": [
    15,
    24,
    25
  ],
  "bo-lh-u09": [
    16,
    26,
    27
  ],
  "bo-lh-u10": [
    22,
    23,
    28
  ],
  "bo-lh-u11": [
    34,
    35,
    36
  ],
  "bo-lh-u12": [
    29,
    30,
    37,
    38
  ],
  "bo-lh-u13": [
    20,
    21,
    32
  ],
  "bo-lh-u14": [
    17,
    18,
    39
  ],
  "bo-lh-u15": [
    31,
    33,
    40,
    41
  ]
};

export const SAMUELS_UNIT_TRACKS: Record<string, SamuelsTrackRef[]> = {
  "bo-lh-u01": [
    {
      "id": "sam-u01-t01",
      "title": "Unit 1 字母・音節與聲調朗讀（CD1 Tracks 1–14）",
      "cd": 1,
      "track": 1
    }
  ],
  "bo-lh-u02": [
    {
      "id": "sam-u02-d1",
      "title": "Dialogue 1",
      "cd": 1,
      "track": 15
    },
    {
      "id": "sam-u02-d2",
      "title": "Dialogue 2",
      "cd": 1,
      "track": 16
    }
  ],
  "bo-lh-u03": [
    {
      "id": "sam-u03-d1",
      "title": "Dialogue 1",
      "cd": 1,
      "track": 20
    },
    {
      "id": "sam-u03-d2",
      "title": "Dialogue 2",
      "cd": 1,
      "track": 21
    },
    {
      "id": "sam-u03-d3",
      "title": "Dialogue 3",
      "cd": 1,
      "track": 22
    }
  ],
  "bo-lh-u04": [
    {
      "id": "sam-u04-d1",
      "title": "Dialogue 1",
      "cd": 1,
      "track": 31
    },
    {
      "id": "sam-u04-d2",
      "title": "Dialogue 2",
      "cd": 1,
      "track": 32
    },
    {
      "id": "sam-u04-d3",
      "title": "Dialogue 3",
      "cd": 1,
      "track": 33
    }
  ],
  "bo-lh-u05": [
    {
      "id": "sam-u05-d1",
      "title": "Dialogue 1",
      "cd": 1,
      "track": 38
    },
    {
      "id": "sam-u05-d2",
      "title": "Dialogue 2",
      "cd": 1,
      "track": 39
    }
  ],
  "bo-lh-u06": [
    {
      "id": "sam-u06-d1",
      "title": "Dialogue 1",
      "cd": 1,
      "track": 40
    },
    {
      "id": "sam-u06-d2",
      "title": "Dialogue 2",
      "cd": 1,
      "track": 45
    },
    {
      "id": "sam-u06-d3",
      "title": "Dialogue 3",
      "cd": 1,
      "track": 46
    }
  ],
  "bo-lh-u07": [
    {
      "id": "sam-u07-d1",
      "title": "Dialogue 1",
      "cd": 1,
      "track": 50
    },
    {
      "id": "sam-u07-d2",
      "title": "Dialogue 2",
      "cd": 1,
      "track": 51
    }
  ],
  "bo-lh-u08": [
    {
      "id": "sam-u08-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 1
    },
    {
      "id": "sam-u08-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 2
    }
  ],
  "bo-lh-u09": [
    {
      "id": "sam-u09-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 7
    },
    {
      "id": "sam-u09-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 8
    }
  ],
  "bo-lh-u10": [
    {
      "id": "sam-u10-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 13
    },
    {
      "id": "sam-u10-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 14
    }
  ],
  "bo-lh-u11": [
    {
      "id": "sam-u11-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 18
    },
    {
      "id": "sam-u11-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 19
    }
  ],
  "bo-lh-u12": [
    {
      "id": "sam-u12-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 23
    },
    {
      "id": "sam-u12-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 24
    }
  ],
  "bo-lh-u13": [
    {
      "id": "sam-u13-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 28
    },
    {
      "id": "sam-u13-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 29
    }
  ],
  "bo-lh-u14": [
    {
      "id": "sam-u14-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 33
    },
    {
      "id": "sam-u14-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 34
    }
  ],
  "bo-lh-u15": [
    {
      "id": "sam-u15-d1",
      "title": "Dialogue 1",
      "cd": 2,
      "track": 35
    },
    {
      "id": "sam-u15-d2",
      "title": "Dialogue 2",
      "cd": 2,
      "track": 36
    }
  ]
};

export function buildSoundCloudEmbedUrl(trackUrl: string): string {
  const params = new URLSearchParams({
    url: trackUrl,
    color: "#34d399",
    auto_play: "false",
    hide_related: "true",
    show_comments: "false",
    show_user: "false",
    show_reposts: "false",
    show_teaser: "false",
    visual: "false",
  });
  return `https://w.soundcloud.com/player/?${params.toString()}`;
}
