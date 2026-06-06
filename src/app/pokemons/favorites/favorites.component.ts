import { Component, OnInit } from "@angular/core";
import { Pokemon } from "../donnees/pokemon";
import { PokemonsService } from "../pokemons.service";
import { Router } from "@angular/router";
import { PokemonTypeColor } from "../pipes/pokemon-type-color.pipe";
import { DatePipe } from "@angular/common";
import { PokemonRarete } from "../pipes/pokemon-rarete.pipe";

@Component({
  standalone: true,
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  imports: [PokemonTypeColor, DatePipe, PokemonRarete]
})
export class FavoritesComponent implements OnInit {

  favorites: Pokemon[] = [];

  constructor(private pokemonsService: PokemonsService, private router: Router) {}

  ngOnInit(): void {
    this.pokemonsService.getPokemons().subscribe((pokemons) => {
      this.favorites = pokemons.filter(p => p.isFavorite);
    });
  }

  goToDetail(pokemon: Pokemon) {
    this.router.navigate(['/pokemon', pokemon.id]);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
