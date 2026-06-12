namespace GameStore.Api.Dtos;

//return this client. its an API
public record GameDetailsDto(
   int Id,
   string Name,
   int GenreId,
   decimal Price,
   DateOnly ReleaseDate
);