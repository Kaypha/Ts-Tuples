interface Album {
  title: string;
  // add other properties if needed, e.g., artist: string;
}

function getAlbumFormats(album:Album,...formats:string[]){
    return `${album.title} is available in the following formats: ${formats.join(",",)}`;
}