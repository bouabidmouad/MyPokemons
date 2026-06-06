import { Routes } from "@angular/router";
import { PokemonsComponent } from './list/pokemons.component';
import { DetailPokemonComponent } from './detail/detail-pokemon.component';
import { EditPokemonComponent } from './edit/edit-pokemon.component';
import { AddPokemonComponent } from "./add/add-pokemon.component";

export const pokemonsRoutes: Routes = [
  { path: 'all', loadComponent: () => PokemonsComponent, data: { animation: 'list' } },
  { path: 'add', loadComponent: () => AddPokemonComponent, data: { animation: 'add' } },
  { path: 'favorites', loadComponent: () => import('./favorites/favorites.component').then(m => m.FavoritesComponent), data: { animation: 'favorites' } },
  { path: 'compare/:id1/:id2', loadComponent: () => import('./compare/compare-pokemon.component').then(m => m.ComparePokemonComponent), data: { animation: 'compare' } },
  { path: 'edit/:id', loadComponent: () => EditPokemonComponent, data: { animation: 'edit' } },
  { path: ':id', loadComponent: () => DetailPokemonComponent, data: { animation: 'detail' } },
]
