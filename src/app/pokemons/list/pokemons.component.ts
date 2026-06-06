import { Component, OnInit } from "@angular/core";
import { Pokemon } from "../donnees/pokemon";
import { DatePipe } from "@angular/common";
import { PokemonTypeColor } from "../pipes/pokemon-type-color.pipe";
import { BorderCardDirective } from "../directives/border-card.directive";
import { Router, RouterLink } from "@angular/router";
import { PokemonsService } from "../pokemons.service";
import { SearchPokemonComponent } from "../search-pokemons/search-pokemons.component";

@Component({
  standalone: true,
  selector: 'list-pokemons',
  templateUrl: './pokemons.component.html',
  imports: [DatePipe, PokemonTypeColor, BorderCardDirective, SearchPokemonComponent, RouterLink]
})
export class PokemonsComponent implements OnInit {

  allPokemons: Pokemon[] = [];
  filteredPokemons: Pokemon[] = [];
  types: string[] = [];
  selectedType: string = '';
  selectedRarete: string = '';
  selectedForCompare: Pokemon[] = [];

  constructor(private router: Router, private pokemonService: PokemonsService) {}

  ngOnInit(): void {
    this.types = this.pokemonService.getPokemonTypes();
    this.pokemonService.getPokemons().subscribe((pokemons) => {
      this.allPokemons = pokemons;
      this.filteredPokemons = pokemons;
    });
  }

  applyFilters(): void {
    this.filteredPokemons = this.allPokemons.filter(p => {
      const matchType = this.selectedType === '' || p.types.includes(this.selectedType);
      const matchRarete = this.selectedRarete === '' || p.rarete === this.selectedRarete;
      return matchType && matchRarete;
    });
  }

  onTypeFilter(event: Event) {
    this.selectedType = (event.target as HTMLSelectElement).value;
    this.applyFilters();
  }

  onRareteFilter(event: Event) {
    this.selectedRarete = (event.target as HTMLSelectElement).value;
    this.applyFilters();
  }

  selectPokemon(pokemon: Pokemon) {
    this.router.navigate(['/pokemon', pokemon.id]);
  }

  deletePokemon(pokemon: Pokemon) {
    this.pokemonService.deletePokemon(pokemon).subscribe(() => {
      this.allPokemons = this.allPokemons.filter(p => p.id !== pokemon.id);
      this.applyFilters();
    });
  }

  toggleCompare(pokemon: Pokemon) {
    const index = this.selectedForCompare.findIndex(p => p.id === pokemon.id);
    if (index > -1) {
      this.selectedForCompare.splice(index, 1);
    } else if (this.selectedForCompare.length < 2) {
      this.selectedForCompare.push(pokemon);
    }
  }

  isSelectedForCompare(pokemon: Pokemon): boolean {
    return this.selectedForCompare.some(p => p.id === pokemon.id);
  }

  goToCompare() {
    if (this.selectedForCompare.length === 2) {
      this.router.navigate(['/pokemon/compare', this.selectedForCompare[0].id, this.selectedForCompare[1].id]);
    }
  }
}
