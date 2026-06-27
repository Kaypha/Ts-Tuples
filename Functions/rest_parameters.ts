function getAlbumFormats(album:Album,...formats:string[]){
    return `${album.title} is available in the following formats: ${formats.join(",",)}`;
}