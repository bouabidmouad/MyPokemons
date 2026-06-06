import { Pipe, PipeTransform } from "@angular/core";


@Pipe({ name: 'pokemonRarete', standalone: true })
export class PokemonRarete implements PipeTransform {

  transform(rarete: string): string {
    let color : string;

    if (rarete.length == 5) {
      return 'yellow-text text-accent-4';
    }else if (rarete.length >= 3) {
      return 'blue-grey-text text-lighten-4';
    }else {
      return 'deep-orange-text text-accent-2';
    }



    
  }
}