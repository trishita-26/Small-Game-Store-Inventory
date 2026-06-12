namespace GameStore.Api.Dtos;

//return this client. its an API
public record GameSummaryDto(
   int Id,
   string Name,
   string Genre,
   decimal Price,
   DateOnly ReleaseDate 
); 