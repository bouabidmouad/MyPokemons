import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { PokemonsService } from "../pokemons.service";
import { Pokemon } from "../donnees/pokemon";
import { PokemonTypeColor } from "../pipes/pokemon-type-color.pipe";
import { PokemonRarete } from "../pipes/pokemon-rarete.pipe";
import { DatePipe } from "@angular/common";
import { forkJoin } from "rxjs";

@Component({
  standalone: true,
  selector: 'app-compare',
  templateUrl: './compare-pokemon.component.html',
  imports: [PokemonTypeColor, PokemonRarete, DatePipe]
})
export class ComparePokemonComponent implements OnInit {

  pokemon1: Pokemon | null = null;
  pokemon2: Pokemon | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonsService: PokemonsService
  ) {}

  ngOnInit(): void {
    const id1 = this.route.snapshot.params['id1'];
    const id2 = this.route.snapshot.params['id2'];

    forkJoin([
      this.pokemonsService.getPokemon(id1),
      this.pokemonsService.getPokemon(id2)
    ]).subscribe(([p1, p2]) => {
      this.pokemon1 = p1;
      this.pokemon2 = p2;
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
