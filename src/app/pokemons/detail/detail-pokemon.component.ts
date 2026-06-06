import { Component, OnInit } from "@angular/core";
import { Pokemon } from "../donnees/pokemon";
import { PokemonTypeColor } from "../pipes/pokemon-type-color.pipe";
import { ActivatedRoute, Router } from "@angular/router";
import { DatePipe } from "@angular/common";
import { PokemonsService } from "../pokemons.service";
import { PokemonRarete } from "../pipes/pokemon-rarete.pipe";

@Component({
  standalone: true,
  selector: 'detail-Pokemon',
  templateUrl: 'detail-pokemon.component.html',
  imports: [PokemonTypeColor, DatePipe, PokemonRarete]
})
export class DetailPokemonComponent implements OnInit {

  pokemon: Pokemon | null = null;
  allIds: number[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonsService: PokemonsService
  ) {}

  ngOnInit(): void {
    this.pokemonsService.getPokemons().subscribe((pokemons) => {
      this.allIds = pokemons.map(p => p.id);
    });

    this.route.params.subscribe(params => {
      const id = params['id'];
      this.pokemonsService.getPokemon(id).subscribe((pokemon) => this.pokemon = pokemon);
    });
  }

  get currentIndex(): number {
    return this.pokemon ? this.allIds.indexOf(this.pokemon.id) : -1;
  }

  get prevId(): number | null {
    return this.currentIndex > 0 ? this.allIds[this.currentIndex - 1] : null;
  }

  get nextId(): number | null {
    return this.currentIndex < this.allIds.length - 1 ? this.allIds[this.currentIndex + 1] : null;
  }

  goPrev() {
    if (this.prevId !== null) this.router.navigate(['/pokemon', this.prevId]);
  }

  goNext() {
    if (this.nextId !== null) this.router.navigate(['/pokemon', this.nextId]);
  }

  toggleFavorite() {
    if (this.pokemon) {
      this.pokemon.isFavorite = !this.pokemon.isFavorite;
      this.pokemonsService.updatePokemon(this.pokemon).subscribe();
    }
  }

  goBack() {
    this.router.navigate(['/']);
  }

  goEdit(pokemon: Pokemon) {
    this.router.navigate(['/pokemon/edit', pokemon.id]);
  }
}
