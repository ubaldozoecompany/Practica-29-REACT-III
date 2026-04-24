import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';


export const SongFamous = () => {
  const { artist } = useParams<{ artist: string }>();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch<{ top: any[] }>(
    `https://www.theaudiodb.com/api/v1/json/123/track-top10.php?s=${artist}`
    
  );

  if (loading) return <p>Cargando información...</p>;
  if (error) return <p>Error al cargar el detalle.</p>;

  const info = data?.top?.[0];

  return (
    <div>
      <button onClick={() => navigate(-1)}>Volver</button>
      {info ? (
        <>
          <article key={info.idAlbum}>
            <h3>Album: {info.strAlbum}</h3>
            <p>Artista: {info.strArtist}</p>
            <p>cancion: {info.strTrack}</p>
            <p>Descripcion: {info.strDescriptionEN}</p>
            <img alt={`${info.strTrackThumb} Album Poster`}  src={info.strTrackThumb} width="150"/>
          </article>
        </>

      ) : <p>No se encontró información.</p>}
    </div>
  );
};

