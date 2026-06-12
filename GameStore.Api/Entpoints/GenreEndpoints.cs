using GameStore.Api.Data;
using GameStore.Api.Dtos;
using GameStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStore.Api.Endpoints;

public static class GenreEndpoints
{
    public static void MapGenresEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/genres");

        //get /genres
        group.MapGet("/", async (GameStoreContext dbContext) =>
              await dbContext.Set<Genre>()
                                   .Select(genre => new GenreDto(genre.Id, genre.Name))
                                   .AsNoTracking()
                                   .ToListAsync()
              );
    }
}