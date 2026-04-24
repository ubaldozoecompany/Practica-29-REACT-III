import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import React from 'react';

export const SongDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, loading, error } = useFetch<{ album: any[] }>(
    `https://www.theaudiodb.com/api/v1/json/2/album.php?m=${id}`
  );

  if (loading) return <p>Cargando detalles...</p>;
  if (error) return <p>Error al cargar el detalle.</p>;

  const info = data?.album?.[0];

  return (
    <div>
      <button onClick={() => navigate(-1)}>Volver</button>
      {info ? (
        <>
          <h1>{info.strAlbum}</h1>
          <img alt={`${info.strAlbum} Album Poster`}  src={info.strAlbumThumb} width="150"/>
          <p><strong>Artista:</strong> {info.strArtist}</p>
          <p><strong>Año:</strong> {info.intYearReleased}</p>
          <p><strong>Género:</strong> {info.strGenre}</p>
          <p>{info.strDescriptionEN}</p>
        </>
      ) : <p>No se encontró información.</p>}
    </div>
  );
};
