import type { Foto, Texto } from './tipos';

export interface Cancion {
  titulo: string;
  artista: string;
  porQue?: Texto;
  estribillo?: string;
  spotifyId?: string;
  caratula?: Foto;
}
export interface BandaSonora { titulo: string; canciones: Cancion[] }

export const c07: BandaSonora = {
  titulo: 'La banda sonora de nuestra historia',
  canciones: [
    {
      titulo: 'Vuestra canción',
      artista: 'Su artista',
      porQue: { valor: 'Aquí, en dos o tres frases, por qué es vuestra canción: cuándo la oísteis y qué pasaba.', provisional: true },
    },
  ],
};
