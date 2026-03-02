import { Component, NO_ERRORS_SCHEMA, OnInit, inject } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptRouterModule, RouterExtensions } from '@nativescript/angular';
import { ActivatedRoute } from '@angular/router';
import { MovieModel } from '~/core/models/movie.model';
import { MovieService } from '~/core/services/movie.service';

@Component({
    selector: 'ns-movie-details',
    templateUrl: 'movie-details.component.html',
    imports: [NativeScriptCommonModule],
    schemas: [NO_ERRORS_SCHEMA]
})

export class MovieDetailsComponent implements OnInit {
    movie: MovieModel | undefined = undefined;

    movieService = inject(MovieService);
    activatedRoute = inject(ActivatedRoute);
    router = inject(RouterExtensions);

    constructor() { }

    ngOnInit(): void {
        const id = +this.activatedRoute.snapshot.params.id; // + sign parses param as number
        if (id) {
            this.movie = this.movieService.getMovieById(id);
        }
    }

    onBackTap(): void {
        this.router.navigate(["/home"])
    }
}