/** Un solo medio suena a la vez: al reproducir uno, se pausan los demás audios y vídeos. */
export function iniciarAudioUnico(): void {
  document.addEventListener(
    'play',
    (e) => {
      document.querySelectorAll<HTMLMediaElement>('audio,video').forEach((m) => {
        if (m !== e.target) m.pause();
      });
    },
    true,
  );
}
