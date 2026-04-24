import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';


interface Album {
  idAlbum: string;
  strAlbum: string;
  strArtist: string;
  strAlbumThumb: string;
}

export const SearchResults = ({ artist }: { artist: string }) => {
  const url = artist ? `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${artist}` : null;
  const { data, loading, error, refetch } = useFetch<{ album: Album[] }>(url);

  if (loading) return <p>Cargando álbumes...</p>;
  if (error) return (
    <section>
      <p>Hubo un problema: {error}</p>
      <button onClick={refetch}>Reintentar</button>
    </section>
  );

  return (
    <section>

      {data?.album ? (
        data.album.map((album) => (
          <article key={album.idAlbum}>
            <h3>Album: {album.strAlbum}</h3>
            <p>Artista: <Link to={`/song/${album.idAlbum}`}>{album.strArtist}</Link></p>
            <img alt={`${album.strAlbum} Album Poster`}  src={album.strAlbumThumb} width="150"/>
            <br/>
            <Link to={`/song/${album.idAlbum}`}>Ver detalles del álbum</Link>
          </article>
        ))
      ) : (
        artist && <p>No se encontraron resultados.</p>
      )}
    </section>
  );
};
