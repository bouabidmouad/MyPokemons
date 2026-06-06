import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PokemonsService } from '../pokemons.service';
import { Pokemon } from '../donnees/pokemon';

@Component({
  standalone: true,
  selector: 'add-pokemon',
  templateUrl: './add-pokemon.component.html',
  imports: [ReactiveFormsModule]
})
export class AddPokemonComponent {

  pokemonForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Zàéèç]{1,30}$')]),
    hp: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{1,3}$')]),
    cp: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{1,3}$')]),
    picture: new FormControl('', [Validators.required]),
    rarete: new FormControl('★')
  });

  constructor(private router: Router, private pokemonsService: PokemonsService) {}

  onSubmit() {
    const newPokemon = new Pokemon();
    newPokemon.name = this.pokemonForm.value.name!;
    newPokemon.hp = Number(this.pokemonForm.value.hp);
    newPokemon.cp = Number(this.pokemonForm.value.cp);
    newPokemon.picture = this.pokemonForm.value.picture!;
    newPokemon.rarete = this.pokemonForm.value.rarete!;

    this.pokemonsService.addPokemon(newPokemon).subscribe(() => {
      this.router.navigate(['/']);
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
