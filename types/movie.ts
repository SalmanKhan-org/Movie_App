export type Movie = {
  id: string | number;
  title: string;
poster_path: string | null;
    vote_average: number;
    release_date: string;
    overview?: string | null;
};

export type UpdateClickCountParams  = {
  id: string|number;
  title: string;
  poster_path?: string | null;
}

export type TrendingMovie = {
  movie_id: string;
  title: string;
  poster_url: string;
}


export type TrendingCardProps = {
  movie: TrendingMovie;
  index: number;
}