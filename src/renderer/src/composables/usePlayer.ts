import { Howl } from 'howler'

// 音频播放封装（有声读物核心）：基于 Howler.js，统一对外暴露播放接口。
// 视频走 Video.js（见 views/Player.vue），两者通过 stores/player 共享状态。
export interface AudioPlayer {
  play: () => void
  pause: () => void
  seek: (seconds: number) => void
  rate: (value: number) => void
  destroy: () => void
}

export function createAudioPlayer(src: string): AudioPlayer {
  const howl = new Howl({ src: [src], html5: true })

  return {
    play: () => {
      howl.play()
    },
    pause: () => {
      howl.pause()
    },
    seek: (seconds: number) => {
      howl.seek(seconds)
    },
    rate: (value: number) => {
      howl.rate(value)
    },
    destroy: () => {
      howl.unload()
    }
  }
}
