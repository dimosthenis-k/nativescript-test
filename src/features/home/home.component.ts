import { Component, inject, NO_ERRORS_SCHEMA, OnInit, } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptRouterModule, RouterExtensions } from '@nativescript/angular';
import { MovieService } from '../../core/services/movie.service';
import { ItemEventData } from '@nativescript/core';

@Component({
    selector: 'ns-home',
    templateUrl: 'home.component.html',
    imports: [NativeScriptCommonModule, NativeScriptRouterModule],
    schemas: [NO_ERRORS_SCHEMA]
})

export class HomeComponent implements OnInit {
    constructor() { }

    movieService = inject(MovieService);
    router = inject(RouterExtensions);

    ngOnInit() { }

    onMovieTap(args: ItemEventData): void {
        this.router.navigate([
            "details", 
            this.movieService.getMovies()[args.index].id // weird way to do this but ok
        ])
    }

}
